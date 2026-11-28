import { useEffect } from "react";
import type { CSSProperties } from "react";

const GOLD = "#d4af37";
const GOLD_SOFT = "#f5d76e";
const BG = "#0b0b0b";
const CARD = "#161616";
const TEXT = "#f5f5f5";
const MUTED = "#b8b8b8";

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

const innerStyle: CSSProperties = { width: "100%", maxWidth: 640 };

const cardStyle: CSSProperties = {
  background: CARD,
  border: "1px solid #2b2b2b",
  borderRadius: 16,
  padding: 20,
  marginBottom: 16,
};

const tituloSecaoStyle: CSSProperties = {
  fontSize: 17,
  margin: "0 0 8px",
  lineHeight: 1.35,
  color: GOLD_SOFT,
};

const textoStyle: CSSProperties = {
  color: MUTED,
  fontSize: 15,
  lineHeight: 1.6,
  margin: "0 0 10px",
};

export default function Privacidade() {
  useEffect(() => {
    document.title = "Política de Privacidade — HCS System";
  }, []);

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
            Política de Privacidade
          </h2>
          <p style={{ color: MUTED, fontSize: 14, margin: 0 }}>
            Última atualização: 28 de novembro de 2026
          </p>
        </header>

        <section style={cardStyle}>
          <h3 style={tituloSecaoStyle}>1. Quem somos</h3>
          <p style={textoStyle}>
            A Herbert Campos System (CNPJ 63.790.305/0001-64), com sede em São
            Paulo/SP, desenvolve sistemas, sites e automações para pequenos
            negócios, incluindo sistemas de agendamento e atendimento pelo
            WhatsApp. Esta política explica como tratamos os dados pessoais
            coletados por meio dos nossos sistemas e canais de atendimento.
          </p>
        </section>

        <section style={cardStyle}>
          <h3 style={tituloSecaoStyle}>2. Dados que coletamos</h3>
          <p style={textoStyle}>
            Coletamos apenas os dados necessários para o funcionamento dos
            serviços: nome, número de telefone/WhatsApp, mensagens trocadas
            pelos canais de atendimento, informações de agendamento (serviço,
            data e horário) e, quando aplicável, dados de cadastro fornecidos
            pelo próprio cliente do negócio atendido.
          </p>
        </section>

        <section style={cardStyle}>
          <h3 style={tituloSecaoStyle}>3. Para que usamos os dados</h3>
          <p style={textoStyle}>
            Usamos os dados para: realizar e confirmar agendamentos; enviar
            lembretes e avisos relacionados ao atendimento pelo WhatsApp;
            prestar suporte; e operar e melhorar os sistemas contratados pelos
            nossos clientes. Não vendemos dados pessoais e não os usamos para
            finalidades diferentes das descritas aqui.
          </p>
        </section>

        <section style={cardStyle}>
          <h3 style={tituloSecaoStyle}>4. Compartilhamento</h3>
          <p style={textoStyle}>
            As mensagens e notificações pelo WhatsApp são processadas pela
            plataforma WhatsApp Business, da Meta, que atua como operadora
            nesse envio. Também podemos usar provedores de hospedagem e
            infraestrutura necessários para manter os sistemas no ar. Fora
            essas hipóteses, não compartilhamos dados pessoais com terceiros,
            salvo obrigação legal.
          </p>
        </section>

        <section style={cardStyle}>
          <h3 style={tituloSecaoStyle}>5. Seus direitos</h3>
          <p style={textoStyle}>
            Nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018),
            você pode solicitar a confirmação do tratamento, o acesso, a
            correção, a anonimização, o bloqueio ou a eliminação dos seus
            dados pessoais, além de informações sobre o compartilhamento.
            Basta entrar em contato pelo e-mail abaixo.
          </p>
        </section>

        <section style={cardStyle}>
          <h3 style={tituloSecaoStyle}>6. Contato</h3>
          <p style={{ ...textoStyle, margin: 0 }}>
            Herbert Campos System — CNPJ 63.790.305/0001-64
            <br />
            E-mail:{" "}
            <a
              href="mailto:herbertcampos2012@gmail.com"
              style={{ color: GOLD_SOFT }}
            >
              herbertcampos2012@gmail.com
            </a>
          </p>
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
