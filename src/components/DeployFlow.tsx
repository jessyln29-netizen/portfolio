import type { CSSProperties } from "react";
import Reveal from "./Reveal";
import sereneD from "../assets/df-serene-d.webp";
import sereneM from "../assets/df-serene-m.webp";
import impostoD from "../assets/df-meu-imposto-d.webp";
import impostoM from "../assets/df-meu-imposto-m.webp";
import squadD from "../assets/df-squad-up-d.webp";
import squadM from "../assets/df-squad-up-m.webp";
import enviaD from "../assets/df-envia-d.webp";
import enviaM from "../assets/df-envia-m.webp";

import alvorD from "../assets/df-alvor-d.webp";
import alvorM from "../assets/df-alvor-m.webp";

const REPO = "https://github.com/jessyln29-netizen/portfolio";

type Tema = { bg: string; ink: string; soft: string; accent: string; accentInk: string; card: string; line: string };
type Info = {
  pasta: string;
  desk: string;
  mob?: string;
  /** Produto da empresa: protótipo com senha e sem link para o código. */
  empresa?: boolean;
  url?: string;
  endereco?: string;
  repo?: string;
  repoUrl?: string;
  codePath?: string;
  host?: string;
  tema: Tema;
  ia: string;
  commit: string;
  msg: string;
  data: string;
  stats: [string, string][];
};

const dados: Record<string, Info> = {
  alvor: {
    pasta: "alvor",
    desk: alvorD,
    mob: alvorM,
    tema: { bg: "#120B0D", ink: "#FFF1EA", soft: "#C3A9A4", accent: "#F15A3A", accentInk: "#1A0C12", card: "#221519", line: "#3A272C" },
    ia: "O Claude escreveu o site, o protótipo e a simulação em HTML, CSS e JavaScript. Imagens do Gemini.",
    commit: "c4cbf113bde9d2b205eba27c85c6cad705254cf0",
    msg: "Alvor: nova capa, app integrado e apresentação do estudo em 10 slides",
    data: "02/01/2027",
    stats: [
      ["1 pessoa", "da ideia ao site no ar"],
      ["3 páginas", "site, protótipo e simulação"],
      ["10 slides", "o estudo resumido"],
      ["02/01/2027", "no ar desde"],
    ],
  },
  serene: {
    pasta: "serene",
    desk: sereneD,
    mob: sereneM,
    tema: { bg: "#F4EFE8", ink: "#1F2A20", soft: "#5B6657", accent: "#1F2A20", accentInk: "#F4EFE8", card: "#FFFFFF", line: "#E2D9CC" },
    ia: "O Claude escreveu o site em HTML, CSS e JavaScript. Imagens do Gemini, vídeo do Blender.",
    commit: "5dbf15d5579bc554dc13703a57c165dddeb917a2",
    msg: "Adiciona o case Serene: style guide, referências, geração de imagens e protótipo",
    data: "27/12/2026",
    stats: [
      ["1 pessoa", "do briefing ao site no ar"],
      ["5 telas", "no computador e no celular"],
      ["3 ferramentas", "Claude, Gemini e Blender"],
      ["27/12/2026", "no ar desde"],
    ],
  },
  "meu-imposto": {
    pasta: "meu-imposto",
    desk: impostoD,
    mob: impostoM,
    tema: { bg: "#0B1D5C", ink: "#FFFFFF", soft: "#B9C6F2", accent: "#FFFFFF", accentInk: "#0B1D5C", card: "#13287A", line: "#2A3F94" },
    ia: "O Claude escreveu o site e a calculadora em HTML, CSS e JavaScript, com apoio do Gemini.",
    commit: "3c0aa16b000c36454dc7045dd806e240474bffb5",
    msg: "Adiciona o projeto pessoal Meu Imposto, com caso e site navegável",
    data: "22/12/2026",
    stats: [
      ["1 pessoa", "do briefing ao site no ar"],
      ["4 telas", "home, calculadora, o que muda e dicionário"],
      ["2 versões", "publicadas no mesmo dia"],
      ["22/12/2026", "no ar desde"],
    ],
  },
  "squad-up": {
    pasta: "squad-up",
    desk: squadD,
    mob: squadM,
    tema: { bg: "#111210", ink: "#F3EFE6", soft: "#A9A69C", accent: "#FF7A2F", accentInk: "#1A0E05", card: "#1C1D1A", line: "#2E2F2A" },
    ia: "O Claude escreveu as quatro páginas em HTML, CSS e JavaScript. Imagens e vídeo do Gemini.",
    commit: "8a351381c85651a24731a65cc13bdcd63ac0acf8",
    msg: "Squad Up: site navegável em /prototipos/squad-up e botão Ver o site no case",
    data: "21/12/2026",
    stats: [
      ["1 pessoa", "do briefing ao site no ar"],
      ["4 páginas", "home, recrutamento, ID de soldado e arsenal"],
      ["6 versões", "publicadas em um único dia"],
      ["21/12/2026", "no ar desde"],
    ],
  },
  envia: {
    pasta: "envia-plus",
    desk: enviaD,
    mob: enviaM,
    url: "https://jessyln29-netizen.github.io/envia-plus/",
    endereco: "jessyln29-netizen.github.io/envia-plus",
    repo: "jessyln29-netizen / envia-plus",
    repoUrl: "https://github.com/jessyln29-netizen/envia-plus",
    codePath: "",
    host: "GitHub Pages",
    tema: { bg: "#F6F2FF", ink: "#1E1240", soft: "#5A4F7A", accent: "#5B21D6", accentInk: "#FFFFFF", card: "#FFFFFF", line: "#E3DAFB" },
    ia: "O Claude construiu a landing page e o app MVP em HTML, CSS e JavaScript, a partir das minhas decisões de fluxo e interface.",
    commit: "8563988a77e5ee8be38f25bfae796936a692fd45",
    msg: "Envia+ landing page",
    data: "27/07/2026",
    stats: [
      ["1 pessoa", "da landing page ao app"],
      ["2 entregas", "landing page e app MVP"],
      ["7 versões", "publicadas em um único dia"],
      ["27/07/2026", "no ar desde"],
    ],
  },
};

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** Do design ao deploy: painel visual com o caminho real do projeto até o ar. */
export default function DeployFlow({ id }: { id: string }) {
  const info = dados[id];
  if (!info) return null;
  const t = info.tema;
  const url = info.url ?? `https://jesspd.space/prototipos/${info.pasta}/`;
  const endereco = info.endereco ?? `jesspd.space/prototipos/${info.pasta}`;
  const host = info.host ?? "Vercel";
  const senha = info.empresa && !info.url;
  const vars = {
    "--df-bg": t.bg, "--df-ink": t.ink, "--df-soft": t.soft, "--df-accent": t.accent,
    "--df-accent-ink": t.accentInk, "--df-card": t.card, "--df-line": t.line,
  } as CSSProperties;
  const etapas = [
    { t: "Decisão de design", d: "Referências, arquitetura e direção visual, antes de qualquer código.", i: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" },
    { t: "Código com IA", d: info.ia, i: "M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" },
    {
      t: "GitHub",
      d: senha
        ? "Cada versão vira um commit. O protótipo vai criptografado, com dados fictícios."
        : "Cada versão vira um commit, com o histórico de tudo que mudou.",
      i: "M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9",
    },
    host === "Vercel"
      ? { t: "Vercel", d: "Cada ajuste gera um link de prévia. Só vai para o ar quando eu aprovo.", i: "M12 3l10 18H2z" }
      : { t: "GitHub Pages", d: "Cada push no repositório publica a nova versão, sem servidor para manter.", i: "M4 6h16M4 12h16M4 18h10" },
    {
      t: "No ar",
      d: senha
        ? "Publicado com senha, porque é um produto da empresa. Quem tem a senha navega por tudo."
        : "Um site que qualquer pessoa abre, no computador e no celular.",
      i: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
    },
  ];

  return (
    <div className="dfx" style={vars}>
      <Reveal className="dfx-top">
        <div className="dfx-text">
          <span className="dfx-eyebrow">Design Engineering</span>
          <p className="dfx-lead">
            {senha
              ? "Um protótipo feito com IA, versionado no GitHub e publicado na Vercel, protegido por senha."
              : host === "Vercel"
                ? "Um site feito com IA, versionado no GitHub e publicado na Vercel. Sem parar no Figma."
                : "Um site feito com IA, versionado e publicado pelo GitHub. Sem parar no Figma."}
          </p>
          <div className="dfx-pipe">
            <span>Design</span><i aria-hidden="true">→</i><span>Claude</span><i aria-hidden="true">→</i>
            <span>GitHub</span><i aria-hidden="true">→</i><span>{host}</span><i aria-hidden="true">→</i>
            <span className="on">No ar</span>
          </div>
          <ol className="dfx-steps">
            {etapas.map((e, n) => (
              <li key={e.t}>
                <span className="dfx-ic"><Icon d={e.i} /></span>
                <div>
                  <strong><em>{String(n + 1).padStart(2, "0")}</em> {e.t}</strong>
                  <p>{e.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="dfx-visual">
          <div className="dfx-browser">
            <div className="dfx-bar"><i /><i /><i /><span>{endereco}</span></div>
            <img src={info.desk} alt="O site no ar, no computador" loading="lazy" />
          </div>
          {info.mob && <div className="dfx-phone"><img src={info.mob} alt="O site no ar, no celular" loading="lazy" /></div>}
          <div className={`dfx-commit${info.mob ? "" : " solo"}`}>
            <span className="dfx-commit-top"><b>main</b> {info.repo ?? "jessyln29-netizen / portfolio"}</span>
            <span className="dfx-commit-msg">{info.msg}</span>
            <span className="dfx-commit-meta"><code>{info.commit.slice(0, 7)}</code> · {info.data}</span>
          </div>
          <span className="dfx-status"><i /> {senha ? "Produção · com senha" : "Produção · no ar"}</span>
        </div>
      </Reveal>

      <Reveal className="dfx-stats" delay={0.05}>
        {info.stats.map(([n, l]) => (
          <div key={n}>
            <b>{n}</b>
            <span>{l}</span>
          </div>
        ))}
      </Reveal>

      <div className="dfx-cta">
        <a className="dfx-btn" href={url} target="_blank" rel="noopener noreferrer">
          {senha ? "Abrir o protótipo · requer senha ↗" : info.empresa ? "Ver o site no ar ↗" : "Ver o site no ar ↗"}
        </a>
        {!info.empresa && (
          <a
            className="dfx-btn ghost"
            href={info.codePath === "" ? info.repoUrl : `${info.repoUrl ?? REPO}/tree/main/${info.codePath ?? `public/prototipos/${info.pasta}`}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver o código no GitHub ↗
          </a>
        )}
        {!info.empresa && (
          <a className="dfx-btn ghost" href={`${info.repoUrl ?? REPO}/commit/${info.commit}`} target="_blank" rel="noopener noreferrer">Ver o commit ↗</a>
        )}
      </div>
    </div>
  );
}
