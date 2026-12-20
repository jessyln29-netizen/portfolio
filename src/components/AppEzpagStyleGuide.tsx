import { useState } from "react";
import Reveal from "./Reveal";

const escala = [
  { spec: "heading-2 · 48 / 700", name: "$53.65", px: 44, weight: 700 },
  { spec: "heading-4 · 32 / 700", name: "Olá, Maria", px: 30, weight: 700 },
  { spec: "heading-6 · 20 / 700", name: "Próxima parcela", px: 20, weight: 700 },
  { spec: "body-16 · 16 / 400", name: "Texto de corpo das telas", px: 16, weight: 400 },
  { spec: "body-14 · 14 / 500", name: "Rótulos e listas", px: 14, weight: 500 },
  { spec: "overline-12 · 12 / 600", name: "PRÓXIMA PARCELA", px: 12, weight: 600 },
];

const verde = [
  { name: "green-100", hex: "#E6FBF3", light: true },
  { name: "green-300", hex: "#9CEED1", light: true },
  { name: "green-500", hex: "#39DDA2", note: "hover" },
  { name: "green-600", hex: "#08D48B", note: "brand · botão primário" },
  { name: "green-700", hex: "#0A8F5F", note: "tint e pressionado" },
];
const neutros = [
  { name: "Fundo", hex: "#0A0A0A", note: "background" },
  { name: "Card", hex: "#171717", note: "superfície" },
  { name: "Muted", hex: "#262626", note: "secundário" },
  { name: "neutral-700", hex: "#19191C", note: "texto no botão verde" },
  { name: "Texto suave", hex: "#A1A1A1", note: "muted-foreground" },
  { name: "Texto", hex: "#FFFFFF", note: "foreground", light: true },
];
const feedback = [
  { name: "Success", hex: "#08D48B", note: "Em dia, aprovado" },
  { name: "Warning", hex: "#FFC839", note: "Vence hoje, em análise" },
  { name: "Error", hex: "#FF385C", note: "Em atraso, recusado" },
  { name: "Information", hex: "#4075FF", note: "Status e avisos" },
];

const espacos: [string, number][] = [
  ["1", 4], ["2", 8], ["3", 12], ["4", 16], ["6", 24], ["8", 32], ["12", 48],
];
const raios: [string, number][] = [
  ["campo", 12], ["card", 20], ["folha", 32], ["botão", 999],
];

function Swatch({ name, hex, note, light }: { name: string; hex: string; note?: string; light?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };
  return (
    <button className="en-swatch" onClick={copy} title={`Copiar ${hex}`}>
      <span className="en-swatch-chip" style={{ background: hex, boxShadow: light ? "inset 0 0 0 1px rgba(0,0,0,.08)" : "inset 0 0 0 1px rgba(255,255,255,.08)" }} />
      <span className="en-swatch-info">
        <strong>{name}</strong>
        {note && <span className="en-swatch-note">{note}</span>}
        <span className="en-swatch-hex">{copied ? "Copiado!" : hex}</span>
      </span>
    </button>
  );
}

export default function AppEzpagStyleGuide() {
  return (
    <div className="en-ds ap-ds">
      <Reveal className="en-head">
        <span className="en-eyebrow">Design System · EZUI v2</span>
        <h2 className="en-title">O sistema por trás do App EzPag</h2>
        <p className="en-lead">
          O app usa o EZUI v2, o design system da EzPag, numa versão em verde e modo escuro, com o Liquid Glass do
          iOS 26 só nos elementos flutuantes. Recriei aqui em código os tokens que as telas usam. Cada peça abaixo é
          HTML/CSS real.
        </p>
      </Reveal>

      <Reveal className="en-block">
        <div className="en-block-head">
          <h3>Tipografia</h3>
          <span>Vinila Bold nos títulos e Inter no corpo. No Figma e aqui, Inter Bold substitui a Vinila.</span>
        </div>
        <div className="en-type-specimen">
          <span className="en-type-big">Inter.</span>
          <div className="en-type-glyphs">
            <span>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</span>
            <span>a b c d e f g h i j k l m n o p q r s t u v w x y z</span>
            <span>0 1 2 3 4 5 6 7 8 9 &nbsp; $78.45 × 60 · 1 de 3</span>
          </div>
        </div>
        <div className="en-type-scale">
          {escala.map((s) => (
            <div className="en-type-scale-row" key={s.spec}>
              <span className="en-type-scale-spec">{s.spec}</span>
              <span className="en-type-scale-name" style={{ fontSize: s.px, fontWeight: s.weight }}>
                {s.name}
              </span>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="en-block">
        <div className="en-block-head">
          <h3>Paleta de cores</h3>
          <span>O verde é a marca e a ação; o feedback dá cor ao estado da parcela. Clique para copiar o HEX.</span>
        </div>
        <p className="en-group-label">Brand primary</p>
        <div className="en-swatches">{verde.map((c) => <Swatch key={c.name} {...c} />)}</div>
        <p className="en-group-label">Superfícies no modo escuro</p>
        <div className="en-swatches">{neutros.map((c) => <Swatch key={c.name} {...c} />)}</div>
        <p className="en-group-label">Feedback</p>
        <div className="en-swatches">{feedback.map((c) => <Swatch key={c.name} {...c} />)}</div>
      </Reveal>

      <Reveal className="en-block">
        <div className="en-block-head">
          <h3>Componentes</h3>
          <span>Uma ação principal por tela, etapas curtas e valores sempre à vista.</span>
        </div>

        <div className="apds-grid">
          <div>
            <p className="en-group-label">Botões · altura 56 e 48px</p>
            <div className="apds-stack">
              <button className="apb apb-primary">Pagar agora</button>
              <button className="apb apb-tonal">Adiantar parcelas</button>
              <button className="apb apb-text">Já tenho conta</button>
            </div>

            <p className="en-group-label">Status da parcela</p>
            <div className="en-row">
              <span className="apbadge apbadge-success">Em dia</span>
              <span className="apbadge apbadge-warning">Vence hoje</span>
              <span className="apbadge apbadge-error">Em atraso</span>
              <span className="apbadge apbadge-info">Em análise</span>
            </div>

            <p className="en-group-label">Etapas · “1 de 3”</p>
            <div className="apds-steps">
              <div className="apds-steps-top">
                <span>Documentos · 1 de 3</span>
                <span>Próximo: Selfie com documento</span>
              </div>
              <strong>Passaporte ou driver’s license</strong>
              <div className="apds-steps-bar"><i className="on" /><i /><i /></div>
            </div>

            <p className="en-group-label">Campo · default e foco</p>
            <div className="apds-fields">
              <label className="apfield"><span>E-mail</span><input readOnly defaultValue="maria.silva@email.com" /></label>
              <label className="apfield apfield-focus"><span>ZIP code</span><input readOnly defaultValue="02149" /></label>
            </div>
          </div>

          <div>
            <p className="en-group-label">Card de parcela</p>
            <div className="apds-card">
              <span className="apds-over">Próxima parcela</span>
              <span className="apds-value">$53.65</span>
              <span className="apds-sub">Quarta, 18/12 · Visa •••• 4417</span>
              <button className="apb apb-tonal apb-sm">Pagar agora</button>
            </div>
            <div className="apds-card apds-device">
              <span className="apds-device-name">iPhone 17 Pro Max</span>
              <div className="apds-progress"><b style={{ width: "28%" }} /></div>
              <span className="apds-sub">17 de 60 semanas pagas</span>
            </div>

            <p className="en-group-label">Liquid Glass · só no que flutua</p>
            <div className="apds-glass-stage">
              <div className="apds-tabbar">
                <span className="on">Início</span>
                <span>Loja</span>
                <span>Pedidos</span>
                <span>Ajuda</span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="en-block">
        <div className="en-block-head">
          <h3>Layout</h3>
          <span>Escala de 4px, controles de 40 a 56px e cantos generosos, no padrão do iOS.</span>
        </div>
        <div className="en-two">
          <div>
            <p className="en-group-label">Espaçamento, base 4px</p>
            <div className="en-space">
              {espacos.map(([n, px]) => (
                <div className="en-space-row" key={n}>
                  <span className="en-space-n">{n}</span>
                  <span className="en-space-px">{px}px</span>
                  <span className="en-space-bar" style={{ width: px }} />
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="en-group-label">Raio de borda</p>
            <div className="en-radii">
              {raios.map(([name, px]) => (
                <div className="en-radius" key={name}>
                  <span className="en-radius-box" style={{ borderRadius: px }} />
                  <b>{name}</b>
                  <span>{px > 100 ? "999px" : px + "px"}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
