import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { projects, aiProjects, methodProjects, type Project } from "../data/projects";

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

/* ---------- Métodos IA: título dividido com a imagem no vão ---------- */
export function MetodosIA() {
  const navigate = useNavigate();
  const p = methodProjects[0];
  if (!p) return null;
  return (
    <section id="metodos-ia" className="split-hero">
      <div className="split-sky" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="split-label">
          <h2 className="section-title">Métodos IA</h2>
          <span className="section-num">02 · Como eu trabalho com IA</span>
        </Reveal>

        <motion.div
          className="split-line"
          initial="closed"
          whileInView="open"
          viewport={{ once: true, margin: "-120px" }}
        >
          <motion.span
            className="split-word"
            variants={{ closed: { x: 60, opacity: 0 }, open: { x: 0, opacity: 1 } }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            O método por trás
          </motion.span>

          <motion.button
            type="button"
            className="split-gap"
            onClick={() => navigate(`/projeto/${p.id}`)}
            aria-label={`Abrir o caso ${p.name}`}
            variants={{ closed: { width: 0, opacity: 0, rotate: -6 }, open: { width: "var(--gap-w)", opacity: 1, rotate: -3 } }}
            transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.15 }}
            whileHover={{ rotate: 0, scale: 1.03 }}
          >
            <img src={p.cover} alt={p.coverAlt} />
            <span className="split-pill">
              {p.name} <ArrowUpRight />
            </span>
          </motion.button>

          <motion.span
            className="split-word"
            variants={{ closed: { x: -60, opacity: 0 }, open: { x: 0, opacity: 1 } }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            dos meus projetos
          </motion.span>
        </motion.div>

        <Reveal className="split-foot">
          <p>
            Como organizo a IA em processos. Mais do que uma ferramenta, este caso mostra como eu penso: antes de pedir
            qualquer coisa à IA, organizo o processo, escrevo o método e decido onde a decisão continua sendo humana.
          </p>
          <button type="button" className="hm-btn hm-btn-primary" onClick={() => navigate(`/projeto/${p.id}`)}>
            Ver o caso {p.name} <ArrowUpRight />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

export function ProjetosIA() {
  return (
    <section id="projetos-ia">
      <div className="wrap">
        <SectionHead title="Projetos criados com apoio da IA" num="03 · Design + IA" />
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
        <SectionHead title="Projetos pessoais" num="04 · Trabalho selecionado" />
        <CollapsingCards list={projects} />
      </div>
    </section>
  );
}
