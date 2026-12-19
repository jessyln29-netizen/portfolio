import { motion } from "framer-motion";
import foto from "../assets/foto.webp";

const scrollTo = (id: string) => (e: React.MouseEvent) => {
  e.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const up = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const pop = (delay: number, rotate = 0) => ({
  initial: { opacity: 0, scale: 0.6, rotate: rotate - 8 },
  animate: { opacity: 1, scale: 1, rotate },
  transition: { type: "spring" as const, stiffness: 260, damping: 16, delay },
});

export default function Hero() {
  return (
    <section className="hero-m">
      <div className="hm-grid" aria-hidden="true" />
      <div className="wrap hm-inner">
        <div className="hm-copy">
          <motion.p className="hm-eyebrow" {...up(0.05)}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
            </svg>
            Contagem, MG · remoto para Brasil e EUA
          </motion.p>

          <motion.h1 className="hm-title" {...up(0.12)}>
            Olá, eu sou a Jess&nbsp;:)
            <span className="hm-role">
              <b>Senior Product Designer</b> &amp; Design Engineer
            </span>
          </motion.h1>

          <motion.p className="hm-sub" {...up(0.22)}>
            Conectando negócio e experiência para escalar, inovar e liderar. Do discovery ao protótipo funcional, com IA no
            processo.
          </motion.p>

          <motion.a className="hm-status" href="#contato" onClick={scrollTo("contato")} {...up(0.38)}>
            <i aria-hidden="true" />
            Aberta a novos projetos
          </motion.a>
        </div>

        <motion.div className="hm-visual" {...up(0.2)}>
          <div className="hm-window">
            <div className="hm-window-bar" aria-hidden="true">
              <span className="dots">
                <i />
                <i />
                <i />
              </span>
              <span className="ctrls">
                <i className="min" />
                <i className="max" />
                <i className="close" />
              </span>
            </div>
            <div className="hm-photo-box">
              <svg className="hm-scribble" viewBox="0 0 400 300" aria-hidden="true">
                <path d="M30 250C70 90 110 60 120 140S90 260 170 120 230 40 240 150s20 110 80-40 40-70 50 10" />
              </svg>
              <img src={foto} alt="Retrato de Jéssica Nascimento" />
            </div>
          </div>

          <motion.span className="hm-tag hm-tag-ux" {...pop(0.55, -4)}>
            UX/
          </motion.span>
          <motion.span className="hm-tag hm-tag-ai" {...pop(0.7, 3)}>
            /IA
          </motion.span>
          <motion.svg className="hm-star" viewBox="0 0 100 100" aria-hidden="true" {...pop(0.85, 0)}>
            <path d="M50 2 58 30 84 14 70 40 98 50 70 60 84 86 58 70 50 98 42 70 16 86 30 60 2 50 30 40 16 14 42 30Z" />
          </motion.svg>
        </motion.div>
      </div>
    </section>
  );
}
