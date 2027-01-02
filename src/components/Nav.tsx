import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { LangToggle } from "../i18n/I18n";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Sobre", id: "sobre" },
  { label: "Alvor", id: "alvor" },
  { label: "Métodos IA", id: "metodos-ia" },
  { label: "Projetos IA", id: "projetos-ia" },
  { label: "Projetos pessoais", id: "trabalho" },
  { label: "Trajetória", id: "trajetoria" },
  { label: "Formação", id: "formacoes" },
  { label: "Contato", id: "contato" },
];

/* Mola com leve ultrapassagem, como a lente do tab bar de vidro. */
const spring = { type: "spring" as const, stiffness: 420, damping: 22, mass: 0.9 };

export default function Nav() {
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [box, setBox] = useState<{ x: number; w: number } | null>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const target = hover ?? active;

  /* Seção visível no momento: a lente descansa sobre ela. */
  useEffect(() => {
    if (location.pathname !== "/") {
      setActive(null);
      return;
    }
    const els = links.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(links.findIndex((l) => l.id === e.target.id));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onTop = () => {
      if (window.scrollY < 200) setActive(null);
    };
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, [location.pathname]);

  useLayoutEffect(() => {
    const measure = () => {
      if (target === null) return;
      const el = itemRefs.current[target];
      const wrap = linksRef.current;
      if (!el || !wrap) return;
      const a = el.getBoundingClientRect();
      const b = wrap.getBoundingClientRect();
      setBox({ x: a.left - b.left, w: a.width });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [target]);

  const headerRef = useRef<HTMLElement>(null);

  /* Fecha o menu ao trocar de página, com Esc ou com um toque fora dele. */
  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }
    /* Espera o menu fechar antes de rolar, para o destino não se mover. */
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: "smooth" });
    });
  };

  const home = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (location.pathname !== "/") navigate("/");
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="site-nav" ref={headerRef}>
      <div className="lg-nav">
        <a className="nav-mark" href="/" onClick={home}>
          Jéssica <span>Nascimento</span>
        </a>

        <div className="lg-links" ref={linksRef} onMouseLeave={() => setHover(null)}>
          {box && (
            <motion.span
              className="lg-lens"
              aria-hidden="true"
              initial={false}
              animate={{ x: box.x - 6, width: box.w + 12, opacity: target === null ? 0 : 1, scale: target === null ? 0.92 : 1 }}
              transition={spring}
            >
              <span className="lg-lens-rim" />
            </motion.span>
          )}
          <nav className="links" aria-label="Seções">
            {links.map((l, i) => (
              <a
                key={l.id}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                href={`#${l.id}`}
                onClick={go(l.id)}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className={target === i ? "on" : ""}
                aria-current={active === i ? "true" : undefined}
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="lg-actions">
          <LangToggle />
          <ThemeToggle />
          <button
            type="button"
            className="nav-burger"
            aria-controls="menu-mobile"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={open ? "open" : ""} />
            <span className={open ? "open" : ""} />
            <span className={open ? "open" : ""} />
          </button>
        </div>
      </div>

      {open && (
        <motion.nav
          id="menu-mobile"
          className="mobile-menu"
          aria-label="Menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={go(l.id)}>
              {l.label}
            </a>
          ))}
        </motion.nav>
      )}
    </header>
  );
}
