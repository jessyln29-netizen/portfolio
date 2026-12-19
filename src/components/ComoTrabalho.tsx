import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";

const steps = [
  {
    num: "01",
    title: "Entender",
    desc: "Compreendo usuários, negócio, contexto e o problema que realmente precisa ser resolvido.",
    tags: ["Usuários", "Negócio", "Contexto", "Problema"],
  },
  {
    num: "02",
    title: "Explorar",
    desc: "Pesquisa, benchmark, jornadas, hipóteses, fluxos e exploração de diferentes caminhos para a solução.",
    tags: ["Pesquisa", "Benchmark", "Jornadas", "Hipóteses", "Fluxos"],
  },
  {
    num: "03",
    title: "Desenhar",
    desc: "Arquitetura, interface, interação, Design System e prototipação da experiência.",
    tags: ["Arquitetura", "Interface", "Interação", "Design System", "Protótipo"],
  },
  {
    num: "04",
    title: "Construir com IA",
    desc: "Utilizo ferramentas de IA para transformar conceitos e interfaces em experiências funcionais e explorar rapidamente alternativas de implementação.",
    tags: ["Claude", "ChatGPT", "Protótipo funcional", "Alternativas"],
    ai: true,
  },
  {
    num: "05",
    title: "Testar e iterar",
    desc: "Avalio o comportamento da solução, identifico problemas e refino a experiência a partir dos aprendizados.",
    tags: ["Comportamento", "Problemas", "Refinamento", "Aprendizados"],
  },
];

const DURATION = 5200;

export default function ComoTrabalho() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px" });
  const reduce = useReducedMotion();
  const playing = inView && !paused && !reduce;

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setActive((a) => (a + 1) % steps.length), DURATION);
    return () => window.clearTimeout(t);
  }, [active, playing]);

  const s = steps[active];

  return (
    <section className="method pr">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 className="section-title">Como eu trabalho</h2>
          <span className="section-num">05</span>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            ref={ref}
            className="pr-stage"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="pr-rail" role="tablist" aria-label="Etapas do processo">
              <span className="pr-line" aria-hidden="true">
                <motion.i animate={{ scaleX: active / (steps.length - 1) }} transition={{ type: "spring", stiffness: 120, damping: 22 }} />
              </span>
              {steps.map((st, i) => (
                <button
                  key={st.num}
                  type="button"
                  role="tab"
                  id={`pr-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="pr-panel"
                  className={`pr-step${i === active ? " is-active" : ""}${i < active ? " is-done" : ""}${st.ai ? " is-ai" : ""}`}
                  onClick={() => setActive(i)}
                >
                  {i === active && (
                    <motion.span
                      layoutId="pr-lens"
                      className="pr-lens"
                      transition={{ type: "spring", stiffness: 420, damping: 30, mass: 0.9 }}
                    />
                  )}
                  <span className="pr-dot">{st.num}</span>
                  <span className="pr-label">{st.title}</span>
                  {i === active && playing && (
                    <motion.span
                      key={`bar-${active}`}
                      className="pr-timer"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: DURATION / 1000, ease: "linear" }}
                      aria-hidden="true"
                    />
                  )}
                </button>
              ))}
            </div>

            <div id="pr-panel" role="tabpanel" aria-labelledby={`pr-tab-${active}`} className={`pr-panel${s.ai ? " is-ai" : ""}`}>
              <span className="pr-ghost" aria-hidden="true">{s.num}</span>
              <AnimatePresence mode="wait">
                <motion.div
                  key={s.num}
                  className="pr-content"
                  initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="pr-kicker">
                    Etapa {s.num} de 0{steps.length}
                    {s.ai && <span className="pr-ai">IA no processo</span>}
                  </p>
                  <h3 className="pr-title">{s.title}</h3>
                  <p className="pr-desc">{s.desc}</p>
                  <ul className="pr-tags">
                    {s.tags.map((t, i) => (
                      <motion.li key={t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.05 }}>
                        {t}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="pr-nav">
                <button type="button" className="pr-arrow" aria-label="Etapa anterior" onClick={() => setActive((a) => (a - 1 + steps.length) % steps.length)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
                </button>
                <button type="button" className="pr-arrow" aria-label="Próxima etapa" onClick={() => setActive((a) => (a + 1) % steps.length)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
                </button>
              </div>
            </div>

            <p className="pr-loop">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5" /></svg>
              Um ciclo, não uma linha reta: o que aprendo no teste volta para o entendimento.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
