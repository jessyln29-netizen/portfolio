import Reveal from "./Reveal";

const REPO = "https://github.com/jessyln29-netizen/portfolio";

type Info = {
  pasta: string;
  ia: string;
  publicado: string;
  commit: string;
  versoes: string;
  arquivos: string;
};

const dados: Record<string, Info> = {
  serene: {
    pasta: "serene",
    ia: "O Claude escreveu o site em HTML, CSS e JavaScript. As imagens vieram do Gemini e o vídeo do Blender.",
    publicado: "27/12/2026",
    commit: "5dbf15d5579bc554dc13703a57c165dddeb917a2",
    versoes: "1 publicação",
    arquivos: "1 arquivo, 5,2 MB, com imagens e vídeo embutidos",
  },
  "meu-imposto": {
    pasta: "meu-imposto",
    ia: "O Claude escreveu o site e a calculadora em HTML, CSS e JavaScript, com apoio do Gemini.",
    publicado: "22/12/2026",
    commit: "3c0aa16b000c36454dc7045dd806e240474bffb5",
    versoes: "2 publicações no mesmo dia",
    arquivos: "3 arquivos, 664 KB",
  },
  "squad-up": {
    pasta: "squad-up",
    ia: "O Claude escreveu as quatro páginas em HTML, CSS e JavaScript. Imagens e vídeo vieram do Gemini.",
    publicado: "21/12/2026",
    commit: "8a351381c85651a24731a65cc13bdcd63ac0acf8",
    versoes: "6 publicações no mesmo dia, uma por ajuste",
    arquivos: "9 itens, com fontes e imagens hospedadas no próprio site",
  },
};

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

/** Do design ao deploy: o caminho real de um projeto feito com IA até o ar. */
export default function DeployFlow({ id }: { id: string }) {
  const info = dados[id];
  if (!info) return null;
  const url = `https://jesspd.space/prototipos/${info.pasta}/`;
  const etapas = [
    { t: "Decisão de design", d: "Referências, arquitetura e direção visual definidas por mim antes de qualquer código.", i: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" },
    { t: "Código com IA", d: info.ia, i: "M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" },
    { t: "GitHub", d: "Cada versão vira um commit no repositório do portfólio, com histórico de tudo que mudou.", i: "M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9" },
    { t: "Vercel", d: "Cada branch gera um link de prévia para revisar. Quando aprovo, a main publica sozinha.", i: "M12 3l10 18H2z" },
    { t: "No ar", d: "O site abre no navegador de qualquer pessoa, no computador e no celular.", i: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" },
  ];

  return (
    <div className="df">
      <Reveal className="df-trilho">
        <ol>
          {etapas.map((e, n) => (
            <li key={e.t}>
              <span className="df-ic"><Icon d={e.i} /></span>
              <small>{String(n + 1).padStart(2, "0")}</small>
              <strong>{e.t}</strong>
              <p>{e.d}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal className="df-ficha" delay={0.05}>
        <dl>
          <div>
            <dt>Repositório</dt>
            <dd>
              <a href={`${REPO}/tree/main/public/prototipos/${info.pasta}`} target="_blank" rel="noopener noreferrer">
                portfolio/public/prototipos/{info.pasta}
              </a>
            </dd>
          </div>
          <div>
            <dt>Primeira publicação</dt>
            <dd>
              {info.publicado} · commit{" "}
              <a href={`${REPO}/commit/${info.commit}`} target="_blank" rel="noopener noreferrer" className="df-hash">
                {info.commit.slice(0, 7)}
              </a>
            </dd>
          </div>
          <div>
            <dt>Versões</dt>
            <dd>{info.versoes}</dd>
          </div>
          <div>
            <dt>Arquivos</dt>
            <dd>{info.arquivos}</dd>
          </div>
          <div>
            <dt>Hospedagem</dt>
            <dd>Vercel, com publicação automática a cada push na main</dd>
          </div>
          <div>
            <dt>No ar</dt>
            <dd>
              <a href={url} target="_blank" rel="noopener noreferrer">jesspd.space/prototipos/{info.pasta}</a>
            </dd>
          </div>
        </dl>
      </Reveal>
    </div>
  );
}
