import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { projects, aiProjects, methodProjects, type Project } from "../data/projects";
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

/* ---------- Métodos IA: título à esquerda, tela no centro, texto à direita ---------- */
export function MetodosIA() {
  const navigate = useNavigate();
  const p = methodProjects[0];
  if (!p) return null;
  const ease = [0.22, 1, 0.36, 1] as const;
  return (
    <section id="metodos-ia" className="mx">
      <div className="mx-glow" aria-hidden="true" />
      <div className="mx-wrap">
        <div className="mx-left">
          <Reveal>
            <span className="mx-chip">Métodos IA</span>
          </Reveal>
          <motion.h2
            className="mx-title"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease }}
          >
            <span>O método por trás</span>
            <span>dos meus projetos</span>
          </motion.h2>
        </div>

        <div className="mx-center">
          <motion.button
            type="button"
            className="mx-device"
            onClick={() => navigate(`/projeto/${p.id}`)}
            aria-label={`Abrir o caso ${p.name}`}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 110, damping: 18 }}
            whileHover={{ y: -6 }}
          >
            <span className="mx-screen">
              <img src={sbAgentes} alt="Sobrinho: lista de agentes de design e a configuração do agente estrategista de produto" />
            </span>
          </motion.button>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3, ease }}
          >
            <button type="button" className="hm-btn hm-btn-primary mx-btn" onClick={() => navigate(`/projeto/${p.id}`)}>
              Ver o caso {p.name} <ArrowUpRight />
            </button>
          </motion.div>
        </div>

        <motion.p
          className="mx-text"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.1, ease }}
        >
          Como organizo a IA em processos. Mais do que uma ferramenta, este caso mostra como eu penso: antes de pedir
          qualquer coisa à IA, organizo o processo, escrevo o método e decido onde a decisão continua sendo humana.
        </motion.p>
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
