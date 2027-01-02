import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { projects, aiProjects, methodProjects, featuredProjects, type Project } from "../data/projects";
import alHome from "../assets/al-home.webp";
import alSiri from "../assets/al-siri.webp";
import sbAgentes from "../assets/sb-agentes.webp";

const ArrowUpRight = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

function SectionHead({ title, num, intro }: { title: string; num: string; intro?: string }) {
  return (
    <Reveal className="section-head projects-head">
      <div>
        <h2 className="section-title big">{title}</h2>
        <span className="section-num">{num}</span>
        {intro && <p className="projects-intro">{intro}</p>}
      </div>
    </Reveal>
  );
}

/* ---------- Projetos IA: galeria elástica (o card ativo se expande) ---------- */
function ElasticGallery({ list }: { list: Project[] }) {
  const navigate = useNavigate();
  const [active, setActive] = useState(list[0]?.id ?? null);

  return (
    <div className="eg" role="list">
      {list.map((p, i) => {
        const on = active === p.id;
        return (
          <div
            key={p.id}
            role="listitem"
            className={`eg-item${on ? " on" : ""}`}
            onMouseEnter={() => setActive(p.id)}
            onFocus={() => setActive(p.id)}
          >
            <img src={p.cover} alt={p.coverAlt} loading="lazy" />
            <span className="eg-shade" aria-hidden="true" />
            <button
              type="button"
              className="eg-hit"
              onClick={() => (on ? navigate(`/projeto/${p.id}`) : setActive(p.id))}
              aria-label={on ? `Abrir projeto: ${p.name}` : `Mostrar ${p.name}`}
            />
            <div className="eg-content" aria-hidden={!on}>
              <span className="eg-tag">{p.tag}</span>
              <h3>{p.name}</h3>
              <p>{p.cardDesc}</p>
              <span className="eg-cta">
                Ver case <ArrowUpRight />
              </span>
            </div>
            <span className="eg-vertical" aria-hidden="true">
              <em>{String(i + 1).padStart(2, "0")}</em>
              {p.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Projetos pessoais: cards que colapsam em palavras verticais ---------- */
function CollapsingCards({ list }: { list: Project[] }) {
  const navigate = useNavigate();
  const [active, setActive] = useState(list[0]?.id ?? null);
  const total = String(list.length).padStart(2, "0");

  return (
    <div className="cc" role="list">
      {list.map((p, i) => {
        const on = active === p.id;
        return (
          <div
            key={p.id}
            role="listitem"
            className={`cc-item${on ? " on" : ""}`}
            onMouseEnter={() => setActive(p.id)}
            onFocus={() => setActive(p.id)}
          >
            <img src={p.cover} alt={p.coverAlt} loading="lazy" />
            <span className="cc-shade" aria-hidden="true" />
            <button
              type="button"
              className="eg-hit"
              onClick={() => (on ? navigate(`/projeto/${p.id}`) : setActive(p.id))}
              aria-label={on ? `Abrir projeto: ${p.name}` : `Mostrar ${p.name}`}
            />
            <span className="cc-index" aria-hidden="true">
              {String(i + 1).padStart(2, "0")} / {total}
            </span>
            <span className="cc-word" aria-hidden="true">
              {p.name}
            </span>
            <div className="cc-content" aria-hidden={!on}>
              <div>
                <span className="cc-tag">{p.tag}</span>
                <h3>{p.name}</h3>
              </div>
              <span className="cc-cta">
                Ver <ArrowUpRight />
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Alvor: case em destaque ---------- */
export function CaseDestaque() {
  const navigate = useNavigate();
  const p = featuredProjects[0];
  if (!p) return null;
  const open = () => navigate(`/projeto/${p.id}`);
  const up = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });
  return (
    <section id="alvor" className="mx2 alv">
      <div className="wrap">
        <div className="mx2-card">
          <div className="mx2-grid" aria-hidden="true" />
          <div className="mx2-glow" aria-hidden="true" />
          <div className="mx2-copy">
            <motion.p className="mx2-eyebrow" {...up(0)}>
              <i aria-hidden="true" /> 02 · Estudo em destaque
            </motion.p>
            <motion.h2 className="section-title mx2-title" {...up(0.06)}>Alvor</motion.h2>
            <motion.p className="mx2-role" {...up(0.12)}>
              <b>Seu banco</b> atende pelo nome
            </motion.p>
            <motion.p className="mx2-text" {...up(0.18)}>
              Um banco conceito com inteligência artificial que você usa sem precisar abrir o app: nos widgets, pela Siri e no carro.
            </motion.p>
            <motion.ul className="mx2-chips" aria-label="Onde o Alvor aparece" {...up(0.24)}>
              {["No app", "Na tela", "Na voz", "No carro"].map((t) => <li key={t}>{t}</li>)}
            </motion.ul>
            <motion.div className="alv-actions" {...up(0.3)}>
              <button type="button" className="hm-btn hm-btn-primary mx2-btn" onClick={open}>
                Ver o caso {p.name} <ArrowUpRight />
              </button>
              <a className="alv-link" href="/prototipos/alvor/">Abrir o site do Alvor</a>
            </motion.div>
          </div>
          <motion.button type="button" className="alv-phones" onClick={open} aria-label={`Abrir o caso ${p.name}`} {...up(0.2)}>
            <img src={alHome} alt="Início do aplicativo Alvor" loading="lazy" />
            <img src={alSiri} alt="Conversa com o Alvor com o celular bloqueado" loading="lazy" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Métodos IA: painel de destaque ---------- */
export function MetodosIA() {
  const navigate = useNavigate();
  const p = methodProjects[0];
  if (!p) return null;
  const ease = [0.22, 1, 0.36, 1] as const;
  const open = () => navigate(`/projeto/${p.id}`);
  const up = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.7, delay, ease },
  });
  return (
    <section id="metodos-ia" className="mx2">
      <div className="wrap">
        <div className="mx2-card">
          <div className="mx2-grid" aria-hidden="true" />
          <div className="mx2-glow" aria-hidden="true" />

          <div className="mx2-copy">
            <motion.p className="mx2-eyebrow" {...up(0)}>
              <i aria-hidden="true" /> 03 · Como eu trabalho com IA
            </motion.p>
            <motion.h2 className="section-title mx2-title" {...up(0.06)}>
              Métodos IA
            </motion.h2>
            <motion.p className="mx2-role" {...up(0.12)}>
              <b>O método por trás</b> dos meus projetos
            </motion.p>
            <motion.p className="mx2-text" {...up(0.18)}>
              Como organizo a IA em processos. Mais do que uma ferramenta, este caso mostra como eu penso: antes de pedir
              qualquer coisa à IA, organizo o processo, escrevo o método e decido onde a decisão continua sendo humana.
            </motion.p>
            <motion.ul className="mx2-chips" aria-label="O que o Sobrinho organiza" {...up(0.24)}>
              {["Agentes", "Workflows", "Skills", "Personas"].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </motion.ul>
            <motion.div {...up(0.3)}>
              <button type="button" className="hm-btn hm-btn-primary mx2-btn" onClick={open}>
                Ver o caso {p.name} <ArrowUpRight />
              </button>
            </motion.div>
          </div>

          <div className="mx2-visual">
            <motion.button
              type="button"
              className="mx2-device"
              onClick={open}
              aria-label={`Abrir o caso ${p.name}`}
              initial={{ opacity: 0, x: 60, rotate: -2 }}
              whileInView={{ opacity: 1, x: 0, rotate: -2 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 90, damping: 18 }}
              whileHover={{ rotate: 0, y: -6 }}
            >
              <span className="mx2-bar" aria-hidden="true"><i /><i /><i /></span>
              <img src={sbAgentes} alt="Sobrinho: lista de agentes de design e a configuração do agente estrategista de produto" />
            </motion.button>
            <motion.span
              className="mx2-badge glass"
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 240, damping: 16, delay: 0.45 }}
            >
              <b>10</b> agentes de design
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjetosIA() {
  return (
    <section id="projetos-ia">
      <div className="wrap">
        <SectionHead title="Projetos criados com apoio da IA" num="04 · Design + IA" />
        {aiProjects.length === 0 ? (
          <p className="projects-empty">Novos projetos entram aqui em breve.</p>
        ) : (
          <ElasticGallery list={aiProjects} />
        )}
      </div>
    </section>
  );
}

export default function Projetos() {
  return (
    <section id="trabalho">
      <div className="wrap">
        <SectionHead title="Projetos pessoais" num="05 · Trabalho selecionado" />
        <CollapsingCards list={projects} />
      </div>
    </section>
  );
}
