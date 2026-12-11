import { useState } from "react";
import type { CSSProperties } from "react";
import Conectar from "./pages/Conectar";
import Privacidade from "./pages/Privacidade";

/*
 * HCS System — site novo (11/12/2026).
 * Hero com o rosto do Herbert, o que ele faz em poucas linhas, 3 sistemas
 * reais funcionando e UM botão só: WhatsApp. Sem lista de links.
 *
 * FOTO DO HERBERT — SLOT PARA TROCAR:
 * Quando chegar a foto dele em alta resolução, subir como
 * "public/herbert.jpg" no repo e a foto aparece no hero automaticamente.
 * Enquanto o arquivo não existir, o hero mostra o monograma HC em dourado.
 * NÃO subir foto de baixa resolução (ex.: foto de perfil do Instagram
 * 150x150) — o protocolo de vídeo/foto do Herbert proíbe.
 */

const GOLD = "#d4af37";
const GOLD_SOFT = "#f5d76e";
const BG = "#0a0a0a";
const TEXT = "#f5f5f5";
const MUTED = "#c9c9c9";

const WA_LINK =
  "https://wa.me/5511984473244?text=Oi!%20Quero%20ver%20como%20ficaria%20o%20sistema%20pro%20meu%20neg%C3%B3cio.%20Pode%20me%20mostrar%20uma%20demonstra%C3%A7%C3%A3o%20sem%20compromisso%3F";

const DEMOS: { nome: string; segmento: string; linha: string; href: string }[] = [
  {
    nome: "LoveRapunzelle",
    segmento: "Salão",
    linha: "Agendamento com sinal online e assistente de IA.",
    href: "https://loverapunzelle.lovable.app",
  },
  {
    nome: "Leila Miranda",
    segmento: "Sobrancelhas e micropigmentação",
    linha: "Agendamento, assistente de IA e avaliação.",
    href: "https://leila-miranda.lovable.app",
  },
  {
    nome: "Adega do Veinho",
    segmento: "Adega",
    linha: "Sistema de balcão: venda, estoque e nota fiscal.",
    href: "https://pour-and-pantry.lovable.app",
  },
];

const FAZ: { titulo: string; texto: string }[] = [
  {
    titulo: "Agendamento automático",
    texto:
      "Sua cliente escolhe o serviço, o dia e a hora sozinha — 24h, sem você parar o que está fazendo.",
  },
  {
    titulo: "Assistente Bia (IA)",
    texto:
      "Responde a cliente, tira dúvidas e agenda por você — como uma atendente que nunca dorme.",
  },
  {
    titulo: "Loja e pedidos no WhatsApp",
    texto:
      "Catálogo, pedido e pagamento: tudo cai no seu WhatsApp, sem taxa por pedido.",
  },
];

const font =
  "system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

function Bokeh() {
  return (
    <div aria-hidden="true" style={bokehStyle}>
      <span className="bokeh-dot" style={{ ...dot(8, 12, 180), animationDelay: "0s" }} />
      <span className="bokeh-dot" style={{ ...dot(78, 6, 240), animationDelay: "2s" }} />
      <span className="bokeh-dot" style={{ ...dot(88, 42, 140), animationDelay: "4s" }} />
      <span className="bokeh-dot" style={{ ...dot(15, 58, 200), animationDelay: "1s" }} />
      <span className="bokeh-dot" style={{ ...dot(55, 78, 160), animationDelay: "3s" }} />
      <span className="bokeh-dot" style={{ ...dot(38, 28, 110), animationDelay: "5s" }} />
    </div>
  );
}

function dot(left: number, top: number, size: number): CSSProperties {
  return {
    position: "absolute",
    left: `${left}%`,
    top: `${top}%`,
    width: size,
    height: size,
    borderRadius: "50%",
    background:
      "radial-gradient(circle, rgba(245, 214, 110, 0.55) 0%, rgba(212, 175, 55, 0.18) 45%, transparent 70%)",
    filter: "blur(6px)",
  };
}

const bokehStyle: CSSProperties = {
  position: "fixed",
  inset: 0,
  overflow: "hidden",
  pointerEvents: "none",
  zIndex: 0,
  background:
    "radial-gradient(900px 500px at 50% -10%, rgba(212, 175, 55, 0.14), transparent 60%), radial-gradient(700px 500px at 85% 110%, rgba(212, 175, 55, 0.10), transparent 60%), #0a0a0a",
};

const botaoWhats: CSSProperties = {
  display: "inline-block",
  boxSizing: "border-box",
  padding: "18px 30px",
  borderRadius: 999,
  fontSize: 17,
  fontWeight: 800,
  lineHeight: 1.3,
  textAlign: "center",
  textDecoration: "none",
  background: `linear-gradient(135deg, ${GOLD_SOFT}, ${GOLD})`,
  color: "#111111",
  border: `1px solid ${GOLD}`,
  boxShadow: "0 10px 30px rgba(212, 175, 55, 0.25)",
};

function FotoHerbert() {
  const [fotoOk, setFotoOk] = useState(true);
  const tamanho = 196;
  if (!fotoOk) {
    return (
      <div
        style={{
          width: tamanho,
          height: tamanho,
          borderRadius: "50%",
          border: `3px solid ${GOLD}`,
          background:
            "radial-gradient(circle at 35% 30%, #2a2a2a, #111111 70%)",
          color: GOLD_SOFT,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 64,
          fontWeight: 800,
          letterSpacing: 1,
          boxShadow: "0 0 60px rgba(212, 175, 55, 0.35)",
        }}
      >
        HC
      </div>
    );
  }
  return (
    <img
      src="/herbert.jpg"
      alt="Herbert Campos, fundador da HCS System"
      width={tamanho}
      height={tamanho}
      onError={() => setFotoOk(false)}
      style={{
        width: tamanho,
        height: tamanho,
        borderRadius: "50%",
        objectFit: "cover",
        border: `3px solid ${GOLD}`,
        boxShadow: "0 0 60px rgba(212, 175, 55, 0.35)",
        background: "#161616",
      }}
    />
  );
}

function HomePage() {
  return (
    <main
      style={{
        position: "relative",
        minHeight: "100vh",
        background: BG,
        color: TEXT,
        fontFamily: font,
        overflowX: "hidden",
      }}
    >
      <Bokeh />
      <div style={{ position: "relative", zIndex: 1 }}>
        {/* HERO */}
        <section
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "48px 20px 56px",
            boxSizing: "border-box",
          }}
        >
          <FotoHerbert />
          <p
            style={{
              color: GOLD,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: "uppercase",
              margin: "28px 0 16px",
            }}
          >
            Herbert Campos — HCS System
          </p>
          <h1
            style={{
              fontSize: "clamp(34px, 7vw, 58px)",
              lineHeight: 1.12,
              margin: "0 0 18px",
              maxWidth: 780,
              fontWeight: 800,
            }}
          >
            Seu negócio vendendo no WhatsApp,{" "}
            <span style={{ color: GOLD_SOFT }}>24h por dia.</span>
          </h1>
          <p
            style={{
              color: MUTED,
              fontSize: 18,
              lineHeight: 1.6,
              margin: "0 0 32px",
              maxWidth: 560,
            }}
          >
            Agendamento, loja e assistente de IA — sua cliente marca sozinha e
            o pedido cai no seu WhatsApp.
          </p>
          <a style={botaoWhats} href={WA_LINK} target="_blank" rel="noopener noreferrer">
            Quero ver o meu funcionando
          </a>
          <p style={{ color: MUTED, fontSize: 14, margin: "18px 0 0" }}>
            Demonstração gratuita e sem compromisso — você só decide depois de
            ver o seu funcionando.
          </p>
        </section>

        {/* O QUE EU FAÇO */}
        <section
          style={{ maxWidth: 960, margin: "0 auto", padding: "24px 20px 64px" }}
        >
          <h2
            style={{
              fontSize: 26,
              textAlign: "center",
              margin: "0 0 8px",
              lineHeight: 1.3,
            }}
          >
            O que eu faço por você
          </h2>
          <p
            style={{
              color: MUTED,
              textAlign: "center",
              fontSize: 16,
              margin: "0 0 32px",
            }}
          >
            Pra salão, adega, farmácia, loja, delivery — qualquer negócio que
            atende pelo WhatsApp.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 16,
            }}
          >
            {FAZ.map((item) => (
              <div
                key={item.titulo}
                style={{
                  background: "rgba(22, 22, 22, 0.85)",
                  border: "1px solid #2b2b2b",
                  borderLeft: `3px solid ${GOLD}`,
                  borderRadius: 16,
                  padding: 22,
                }}
              >
                <h3 style={{ fontSize: 18, margin: "0 0 10px", lineHeight: 1.35 }}>
                  {item.titulo}
                </h3>
                <p style={{ color: MUTED, fontSize: 15, lineHeight: 1.6, margin: 0 }}>
                  {item.texto}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* VEJA FUNCIONANDO */}
        <section
          style={{ maxWidth: 960, margin: "0 auto", padding: "0 20px 64px" }}
        >
          <h2
            style={{
              fontSize: 26,
              textAlign: "center",
              margin: "0 0 8px",
              lineHeight: 1.3,
            }}
          >
            Veja funcionando
          </h2>
          <p
            style={{
              color: MUTED,
              textAlign: "center",
              fontSize: 16,
              margin: "0 0 32px",
            }}
          >
            Sistemas reais, no ar, atendendo cliente de verdade. Toque pra
            abrir.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 16,
            }}
          >
            {DEMOS.map((demo) => (
              <a
                key={demo.nome}
                href={demo.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  background: "rgba(22, 22, 22, 0.85)",
                  border: "1px solid #2b2b2b",
                  borderRadius: 16,
                  padding: 22,
                  color: TEXT,
                  textDecoration: "none",
                }}
              >
                <p
                  style={{
                    color: GOLD,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    margin: "0 0 8px",
                  }}
                >
                  {demo.segmento}
                </p>
                <h3 style={{ fontSize: 20, margin: "0 0 8px", lineHeight: 1.3 }}>
                  {demo.nome}
                </h3>
                <p style={{ color: MUTED, fontSize: 15, lineHeight: 1.6, margin: "0 0 14px" }}>
                  {demo.linha}
                </p>
                <span style={{ color: GOLD_SOFT, fontWeight: 700, fontSize: 15 }}>
                  Ver funcionando →
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* CTA FINAL */}
        <section
          style={{
            maxWidth: 720,
            margin: "0 auto",
            padding: "16px 20px 72px",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(26px, 5vw, 36px)",
              lineHeight: 1.25,
              margin: "0 0 14px",
            }}
          >
            Quer ver o seu funcionando?
          </h2>
          <p
            style={{
              color: MUTED,
              fontSize: 17,
              lineHeight: 1.6,
              margin: "0 0 28px",
            }}
          >
            Manda um oi no WhatsApp que eu te mostro como fica o do seu
            negócio — sem compromisso.
          </p>
          <a style={botaoWhats} href={WA_LINK} target="_blank" rel="noopener noreferrer">
            Falar comigo no WhatsApp
          </a>
        </section>

        <footer
          style={{
            textAlign: "center",
            color: MUTED,
            fontSize: 13,
            lineHeight: 1.7,
            padding: "24px 20px 32px",
            borderTop: "1px solid #2b2b2b",
          }}
        >
          HCS System — Herbert Campos · São Paulo/SP
          <br />
          <a
            href="/privacidade"
            style={{ color: MUTED, textDecoration: "none" }}
          >
            Política de Privacidade
          </a>
        </footer>
      </div>
    </main>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  if (path === "/conectar") return <Conectar />;
  if (path === "/privacidade") return <Privacidade />;
  return <HomePage />;
}
