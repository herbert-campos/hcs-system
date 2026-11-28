import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

const GOLD = "#d4af37";
const GOLD_SOFT = "#f5d76e";
const BG = "#0b0b0b";
const CARD = "#161616";
const TEXT = "#f5f5f5";
const MUTED = "#b8b8b8";

const FB_APP_ID = "2388064308629353";
const FB_CONFIG_ID = "1096625220061203";
const FB_GRAPH_VERSION = "v24.0";

declare global {
  interface Window {
    FB?: any;
    fbAsyncInit?: () => void;
  }
}

type EventoSignup = {
  evento: string;
  wabaId?: string;
  phoneNumberId?: string;
  bruto: string;
};

const pageStyle: CSSProperties = {
  minHeight: "100vh",
  background: BG,
  color: TEXT,
  fontFamily:
    "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  padding: "32px 16px 40px",
  display: "flex",
  justifyContent: "center",
};

const innerStyle: CSSProperties = { width: "100%", maxWidth: 480 };

const cardStyle: CSSProperties = {
  background: CARD,
  border: "1px solid #2b2b2b",
  borderRadius: 16,
  padding: 20,
  marginBottom: 16,
};

const cardTitleStyle: CSSProperties = {
  fontSize: 18,
  margin: "0 0 8px",
  lineHeight: 1.35,
};

const cardTextStyle: CSSProperties = {
  color: MUTED,
  fontSize: 15,
  lineHeight: 1.55,
  margin: "0 0 16px",
};

const botaoStyle: CSSProperties = {
  display: "block",
  width: "100%",
  boxSizing: "border-box",
  padding: "16px 18px",
  borderRadius: 12,
  fontSize: 16,
  fontWeight: 700,
  lineHeight: 1.35,
  textAlign: "center",
  marginBottom: 10,
  background: `linear-gradient(135deg, ${GOLD_SOFT}, ${GOLD})`,
  color: "#111111",
  border: `1px solid ${GOLD}`,
  cursor: "pointer",
};

const rotuloStyle: CSSProperties = {
  color: GOLD,
  fontSize: 12,
  textTransform: "uppercase",
  letterSpacing: 2,
  margin: "18px 0 6px",
};

const valorStyle: CSSProperties = {
  background: "#1e1e1e",
  border: "1px solid #2a2a2a",
  borderRadius: 8,
  padding: "10px 12px",
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
  fontSize: 13,
  lineHeight: 1.5,
  wordBreak: "break-all",
  whiteSpace: "pre-wrap",
  margin: 0,
};

let sdkCarregando = false;

export default function Conectar() {
  const [sdkPronto, setSdkPronto] = useState(false);
  const [status, setStatus] = useState("Aguardando — carregando o Facebook SDK…");
  const [codigo, setCodigo] = useState("");
  const [wabaId, setWabaId] = useState("");
  const [phoneNumberId, setPhoneNumberId] = useState("");
  const [eventos, setEventos] = useState<EventoSignup[]>([]);
  const statusRef = useRef(status);
  statusRef.current = status;

  useEffect(() => {
    document.title = "Conectar WhatsApp — HCS System";
  }, []);

  // Carrega o Facebook JS SDK uma única vez e inicializa com o app da HCS.
  useEffect(() => {
    const initFb = () => {
      if (!window.FB) return;
      window.FB.init({
        appId: FB_APP_ID,
        autoLogAppEvents: true,
        xfbml: true,
        version: FB_GRAPH_VERSION,
      });
      setSdkPronto(true);
      setStatus("Pronto — toque no botão para abrir o fluxo de conexão.");
    };

    if (window.FB) {
      initFb();
      return;
    }

    window.fbAsyncInit = initFb;

    if (!sdkCarregando && !document.getElementById("facebook-jssdk")) {
      sdkCarregando = true;
      const js = document.createElement("script");
      js.id = "facebook-jssdk";
      js.src = "https://connect.facebook.net/en_US/sdk.js";
      js.async = true;
      js.defer = true;
      document.body.appendChild(js);
    }
  }, []);

  // Escuta as mensagens do fluxo de Cadastro Incorporado (WA_EMBEDDED_SIGNUP).
  useEffect(() => {
    const listener = (event: MessageEvent) => {
      if (!event.origin.endsWith("facebook.com")) return;
      let data: any = event.data;
      try {
        if (typeof data === "string") data = JSON.parse(data);
      } catch {
        return;
      }
      if (!data || data.type !== "WA_EMBEDDED_SIGNUP") return;

      const nomeEvento: string = data.event ?? "EVENTO_SEM_NOME";
      const d = data.data ?? {};
      const registro: EventoSignup = {
        evento: nomeEvento,
        wabaId: d.waba_id ? String(d.waba_id) : undefined,
        phoneNumberId: d.phone_number_id ? String(d.phone_number_id) : undefined,
        bruto: JSON.stringify(data),
      };
      setEventos((prev) => [...prev, registro]);
      if (registro.wabaId) setWabaId(registro.wabaId);
      if (registro.phoneNumberId) setPhoneNumberId(registro.phoneNumberId);

      if (
        nomeEvento === "FINISH" ||
        nomeEvento === "FINISH_WHATSAPP_BUSINESS_APP_ONBOARDING"
      ) {
        setStatus("Concluído — número conectado. Confira os dados abaixo.");
      } else if (nomeEvento === "CANCEL") {
        setStatus("Cancelado — o fluxo foi fechado antes da conclusão.");
      } else if (nomeEvento === "ERROR") {
        setStatus("Erro no fluxo — veja o evento registrado abaixo.");
      }
    };

    window.addEventListener("message", listener);
    return () => window.removeEventListener("message", listener);
  }, []);

  const fbLoginCallback = (response: any) => {
    const code: string | undefined = response?.authResponse?.code;
    if (code) {
      setCodigo(code);
      setStatus(
        "Autorizado — conclua as etapas na janela do Facebook. Aguardando a confirmação final…",
      );
    } else {
      setStatus(
        "Login não concluído — sem código de autorização. Tente novamente.",
      );
    }
  };

  const conectar = () => {
    if (!window.FB) {
      setStatus("O Facebook SDK ainda não carregou. Aguarde um instante e tente de novo.");
      return;
    }
    setStatus("Fluxo aberto — conclua as etapas na janela do Facebook.");
    window.FB.login(fbLoginCallback, {
      config_id: FB_CONFIG_ID,
      response_type: "code",
      override_default_response_type: true,
      extras: {
        setup: {},
        featureType: "whatsapp_business_app_onboarding",
        sessionInfoVersion: "3",
      },
    });
  };

  return (
    <main style={pageStyle}>
      <div style={innerStyle}>
        <header style={{ textAlign: "center", marginBottom: 8 }}>
          <h1
            style={{
              color: GOLD,
              fontSize: 30,
              letterSpacing: 2,
              margin: "0 0 8px",
            }}
          >
            HCS System
          </h1>
          <h2 style={{ fontSize: 22, margin: "20px 0 12px" }}>
            Conectar WhatsApp
          </h2>
          <p style={{ color: MUTED, fontSize: 15, margin: 0, lineHeight: 1.5 }}>
            Conecte um número que já está no WhatsApp Business à plataforma da
            HCS System, sem tirar o número do aplicativo.
          </p>
        </header>

        <section style={cardStyle}>
          <h3 style={cardTitleStyle}>📲 Cadastro Incorporado — coexistência</h3>
          <p style={cardTextStyle}>
            Toque no botão, faça login com a conta do Facebook dona do app e
            siga as etapas. O dono do número confirma dentro do WhatsApp
            Business dele. Ao final, os dados da conexão aparecem nesta página.
          </p>
          <button
            type="button"
            style={{ ...botaoStyle, opacity: sdkPronto ? 1 : 0.55 }}
            onClick={conectar}
          >
            Conectar número do WhatsApp
          </button>
          <p style={{ ...cardTextStyle, margin: 0 }}>
            <strong style={{ color: TEXT }}>Status:</strong> {status}
          </p>
        </section>

        <section style={cardStyle}>
          <h3 style={cardTitleStyle}>Dados da conexão</h3>

          <p style={rotuloStyle}>Código de autorização (authResponse.code)</p>
          <p style={valorStyle}>{codigo || "— aguardando —"}</p>

          <p style={rotuloStyle}>WABA ID</p>
          <p style={valorStyle}>{wabaId || "— aguardando —"}</p>

          <p style={rotuloStyle}>Phone Number ID</p>
          <p style={valorStyle}>{phoneNumberId || "— aguardando —"}</p>

          <p style={rotuloStyle}>Eventos recebidos (WA_EMBEDDED_SIGNUP)</p>
          {eventos.length === 0 ? (
            <p style={valorStyle}>— nenhum evento ainda —</p>
          ) : (
            eventos.map((ev, i) => (
              <div key={i} style={{ marginBottom: 10 }}>
                <p style={{ ...valorStyle, marginBottom: 4 }}>
                  <strong>{ev.evento}</strong>
                  {ev.wabaId ? `\nwaba_id: ${ev.wabaId}` : ""}
                  {ev.phoneNumberId
                    ? `\nphone_number_id: ${ev.phoneNumberId}`
                    : ""}
                </p>
                <p
                  style={{
                    ...valorStyle,
                    color: MUTED,
                    fontSize: 11,
                    maxHeight: 120,
                    overflow: "auto",
                  }}
                >
                  {ev.bruto}
                </p>
              </div>
            ))
          )}
        </section>

        <footer
          style={{
            textAlign: "center",
            color: MUTED,
            fontSize: 13,
            lineHeight: 1.5,
            margin: "24px 0 8px",
            paddingTop: 20,
            borderTop: "1px solid #2b2b2b",
          }}
        >
          <a href="/" style={{ color: GOLD_SOFT, textDecoration: "none" }}>
            ← Voltar para a página inicial
          </a>
        </footer>
      </div>
    </main>
  );
}
