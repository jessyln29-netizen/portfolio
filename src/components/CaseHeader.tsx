import { useState } from "react";
import { motion } from "framer-motion";
import type { Project } from "../data/projects";

type Props = {
  project: Project;
  index: number;
  total: number;
  onBack: () => void;
  onPrev: () => void;
  onNext: () => void;
};

const ease = [0.22, 1, 0.36, 1] as const;

/* Frase de destaque do case: usa o kicker quando ele é uma frase, senão a descrição do card. */
function headlineOf(p: Project) {
  return p.kicker.includes("·") ? p.cardDesc : p.kicker;
}

/* Divide a frase em parte normal e parte em destaque. */
function splitEmphasis(text: string): [string, string, string] {
  const comma = text.lastIndexOf(",");
  if (comma > 0) return [text.slice(0, comma + 1) + " ", text.slice(comma + 1).trim(), ""];
  const words = text.split(" ");
  const n = Math.min(3, Math.max(1, words.length - 2));
  return [words.slice(0, -n).join(" ") + " ", words.slice(-n).join(" "), ""];
}

function parseMeta(value: string) {
  const [first, ...rest] = value.split("\n");
  const pillsSrc = rest.length ? rest.join(" · ") : first.includes("·") ? first : "";
  const title = rest.length ? first : first.includes("·") ? "" : first;
  const pills = pillsSrc ? pillsSrc.split("·").map((s) => s.trim()).filter(Boolean) : [];
  return { title, pills };
}

const Arrow = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {dir === "left" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
  </svg>
);

function metaIcon(label: string) {
  const l = label.toLowerCase();
  if (l.includes("papel")) return <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>;
  if (l.includes("ia")) return <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" />;
  if (l.includes("ano")) return <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>;
  if (l.includes("stack")) return <path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5" />;
  return <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></>;
}

function TopBar({ index, total, onBack, onPrev, onNext }: Omit<Props, "project">) {
  return (
    <div className="ch-top">
      <button type="button" className="ch-back" onClick={onBack}>
        <Arrow dir="left" /> <span>Voltar<em> para projetos</em></span>
      </button>
      <div className="ch-pager">
        <span className="ch-count">
          {String(index + 1).padStart(2, "0")} <i>/</i> {String(total).padStart(2, "0")}
        </span>
        <button type="button" className="ch-arrow" onClick={onPrev} aria-label="Case anterior"><Arrow dir="left" /></button>
        <button type="button" className="ch-arrow" onClick={onNext} aria-label="Próximo case"><Arrow dir="right" /></button>
      </div>
    </div>
  );
}

/* ---------- OPÇÃO 1: Editorial (manifesto + abas) ---------- */
export function CaseHeaderA(props: Props) {
  const { project } = props;
  const [lead, strong, tail] = splitEmphasis(headlineOf(project));
  const [tab, setTab] = useState(0);
  const meta = parseMeta(project.meta[tab]?.value ?? "");
  const up = (d: number) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease } });

  return (
    <header className="cha">
      <TopBar {...props} />
      <div className="cha-grid">
        <div>
          <motion.p className="cha-eyebrow" {...up(0.05)}>
            {project.name} <span>·</span> {project.tag}
          </motion.p>
          <motion.h1 className="cha-title" {...up(0.12)}>
            {lead}
            <strong>{strong}</strong>
            {tail}
          </motion.h1>
        </div>
        <motion.div className="cha-summary" {...up(0.22)}>
          {project.summary.split("\n\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </motion.div>
      </div>

      <motion.div className="cha-tabs" role="tablist" aria-label={`Ficha do case ${project.name}`} {...up(0.3)}>
        {project.meta.map((m, i) => (
          <button
            key={m.label}
            type="button"
            role="tab"
            id={`cha-tab-${i}`}
            aria-selected={tab === i}
            aria-controls="cha-panel"
            className={`cha-tab${tab === i ? " is-active" : ""}`}
            onClick={() => setTab(i)}
            onMouseEnter={() => setTab(i)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {metaIcon(m.label)}
            </svg>
            {m.label}
            {tab === i && <motion.span layoutId="cha-line" className="cha-line" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
          </button>
        ))}
      </motion.div>
      <div id="cha-panel" role="tabpanel" aria-labelledby={`cha-tab-${tab}`} className="cha-panel">
        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }}>
          {meta.title && <p className="cha-panel-title">{meta.title}</p>}
          {meta.pills.length > 0 && (
            <ul className="cha-pills">
              {meta.pills.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
        </motion.div>
      </div>

      {project.heroImage && (
        <motion.figure className="cha-hero" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.35, ease }}>
          <img src={project.heroImage} alt={project.heroImageAlt ?? project.name} />
        </motion.figure>
      )}
    </header>
  );
}

/* ---------- OPÇÃO 2: Painel (cartão de destaque como Métodos IA) ---------- */
export function CaseHeaderB(props: Props) {
  const { project, index, total } = props;
  const [lead, strong, tail] = splitEmphasis(headlineOf(project));
  const role = project.meta.find((m) => m.label.toLowerCase().includes("papel"));
  const pills = role ? parseMeta(role.value).pills.slice(0, 6) : [];
  const year = project.meta.find((m) => m.label.toLowerCase() === "ano")?.value;
  const firstPara = project.summary.split("\n\n")[0];
  const more = project.summary.split("\n\n").slice(1);
  const up = (d: number) => ({ initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease } });

  return (
    <header className="chb">
      <TopBar {...props} />
      <div className="chb-card">
        <div className="chb-grid" aria-hidden="true" />
        <div className="chb-glow" aria-hidden="true" />
        <div className="chb-copy">
          <motion.p className="chb-eyebrow" {...up(0.05)}>
            <i aria-hidden="true" /> Case {String(index + 1).padStart(2, "0")} de {String(total).padStart(2, "0")} · {project.tag}
          </motion.p>
          <motion.h1 className="chb-title" {...up(0.1)}>{project.name}</motion.h1>
          <motion.p className="chb-role" {...up(0.16)}>
            {lead}
            <b>{strong}</b>
            {tail}
          </motion.p>
          <motion.p className="chb-text" {...up(0.22)}>{firstPara}</motion.p>
          {pills.length > 0 && (
            <motion.ul className="chb-pills" aria-label="Meu papel" {...up(0.28)}>
              {pills.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </motion.ul>
          )}
        </div>
        {project.heroImage && (
          <div className="chb-visual">
            <motion.div
              className="chb-device"
              initial={{ opacity: 0, x: 70, rotate: -2 }}
              animate={{ opacity: 1, x: 0, rotate: -2 }}
              transition={{ type: "spring", stiffness: 80, damping: 18, delay: 0.2 }}
            >
              <span className="chb-bar" aria-hidden="true"><i /><i /><i /></span>
              <img src={project.heroImage} alt={project.heroImageAlt ?? project.name} />
            </motion.div>
            {year && (
              <motion.span
                className="chb-badge glass"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 240, damping: 16, delay: 0.55 }}
              >
                <b>{year}</b> {project.tag.split("·")[0].trim()}
              </motion.span>
            )}
          </div>
        )}
      </div>

      <motion.dl className="chb-meta" {...up(0.35)}>
        {project.meta.map((m) => {
          const pm = parseMeta(m.value);
          return (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>
                {pm.title || pm.pills.join(" · ")}
                {pm.title && pm.pills.length > 0 && <small>{pm.pills.join(" · ")}</small>}
              </dd>
            </div>
          );
        })}
      </motion.dl>

      {more.length > 0 && (
        <div className="chb-more">
          {more.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}
    </header>
  );
}
