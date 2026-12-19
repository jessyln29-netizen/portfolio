import { useParams, useNavigate, Link, useSearchParams } from "react-router-dom";
import { CaseHeaderA, CaseHeaderB } from "../components/CaseHeader";
import { motion } from "framer-motion";
import { getProject, projects, aiProjects, methodProjects, type CaseSection } from "../data/projects";
import Reveal from "../components/Reveal";
import DesignSystemShowcase from "../components/DesignSystemShowcase";
import RaceOnStyleGuide from "../components/RaceOnStyleGuide";
import EzuiStyleGuide from "../components/EzuiStyleGuide";
import EnviaStyleGuide from "../components/EnviaStyleGuide";
import CreationStages from "../components/CreationStages";
import AppCta from "../components/AppCta";
import CardStack from "../components/CardStack";

const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 12H5M11 18l-6-6 6-6" />
  </svg>
);
const ArrowRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

function CaseSectionBlock({ s }: { s: CaseSection }) {
  const hasImg = !!s.image;
  const layout = s.layout ?? (hasImg ? "imageRight" : "text");
  return (
    <Reveal className={`cs-section cs-${layout}`}>
      <div className="cs-copy">
        {s.kicker && <span className="cs-kicker">{s.kicker}</span>}
        <h2 className="cs-h2">{s.title}</h2>
        {s.paragraphs?.map((p, i) => (
          <p key={i} className="cs-p">
            {p}
          </p>
        ))}
        {s.bullets && (
          <ul className="cs-list">
            {s.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        )}
        {s.compare && (
          <div className="cs-compare">
            {s.compare.map((c, i) => (
              <div key={i} className={`cs-compare-col cs-compare-${c.tone ?? "yes"}`}>
                <p className="cs-compare-title">{c.title}</p>
                <ul>
                  {c.items.map((it, j) => (
                    <li key={j}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        {s.quote && <p className="cs-quote">{s.quote}</p>}
      </div>
      {hasImg && (
        <figure className="cs-figure">
          <img src={s.image} alt={s.imageAlt ?? ""} loading="lazy" />
          {s.caption && <figcaption>{s.caption}</figcaption>}
        </figure>
      )}
    </Reveal>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = getProject(id);
  const [params] = useSearchParams();
  const opcao = params.get("opcao") === "2" ? 2 : 1;
  const hasSwitch = params.has("opcao");

  if (!project) {
    return (
      <main className="wrap pd" style={{ paddingTop: 140, minHeight: "70vh" }}>
        <p className="card-kicker">Projeto não encontrado</p>
        <h2 style={{ fontFamily: "'Poppins', sans-serif" }}>Ops, esse projeto não existe.</h2>
        <div className="pd-nav-next">
          <Link className="back-btn" to="/">
            <ArrowLeft /> Voltar para a home
          </Link>
        </div>
      </main>
    );
  }

  const isAi = aiProjects.some((p) => p.id === project.id);
  const isMethod = methodProjects.some((p) => p.id === project.id);
  const all = [...methodProjects, ...aiProjects, ...projects];
  const index = all.findIndex((p) => p.id === project.id);
  const next = all[(index + 1) % all.length];
  const rich = !!project.sections;

  return (
    <motion.main
      className="wrap pd"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{ paddingBottom: 40 }}
    >
      {hasSwitch && (
        <div className="ch-switch" role="group" aria-label="Comparar opções de cabeçalho">
          {[1, 2].map((n) => (
            <button key={n} type="button" className={opcao === n ? "is-active" : ""} onClick={() => navigate(`/projeto/${project.id}?opcao=${n}`, { replace: true })}>
              Opção {n}
            </button>
          ))}
        </div>
      )}
      {(() => {
        const H = opcao === 2 ? CaseHeaderB : CaseHeaderA;
        const go = (p: { id: string }) => navigate(`/projeto/${p.id}${hasSwitch ? `?opcao=${opcao}` : ""}`);
        return (
          <H
            key={project.id}
            project={project}
            index={index}
            total={all.length}
            onBack={() => navigate(isMethod ? "/#metodos-ia" : isAi ? "/#projetos-ia" : "/#trabalho")}
            onPrev={() => go(all[(index - 1 + all.length) % all.length])}
            onNext={() => go(next)}
          />
        );
      })()}

      {rich ? (
        <>
          {project.sections!.map((s, i) => (
            <CaseSectionBlock s={s} key={i} />
          ))}
          {project.gallery && (
            <Reveal className="cs-gallery">
              {project.galleryTitle && <h2 className="cs-gallery-title">{project.galleryTitle}</h2>}
              {project.galleryVariant === "poster" ? (
                <CardStack
                  items={project.gallery}
                  aspect={1.25}
                  widthFactor={0.44}
                  maxWidth={380}
                  bare
                  intervalMs={4200}
                />
              ) : (
                <CardStack items={project.gallery} />
              )}
            </Reveal>
          )}
        </>
      ) : (
        <>
          <div className="screens-strip">
            <div className="screen-frame">
              <img src={project.cover} alt={project.coverAlt} />
              {project.screenCaption && (
                <div className="screen-caption">{project.screenCaption}</div>
              )}
            </div>
          </div>
          {project.blocks?.map((block, i) => (
            <div className="pd-block" key={i}>
              <p className="pd-label">{block.label}</p>
              {"paragraphs" in block && block.paragraphs.map((p, j) => <p key={j}>{p}</p>)}
              {"items" in block && (
                <ul>
                  {block.items.map((li, j) => (
                    <li key={j}>{li}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </>
      )}

      {project.id === "envia" && <CreationStages />}
      {project.designSystem === "orizon" && <DesignSystemShowcase />}
      {project.designSystem === "raceon" && <RaceOnStyleGuide />}
      {project.designSystem === "envia" && <EnviaStyleGuide />}
      {project.designSystem === "ezui" && <EzuiStyleGuide />}
      {project.appCta && <AppCta {...project.appCta} />}

      <div className="pd-nav-next">
        <button className="back-btn" onClick={() => navigate(`/projeto/${next.id}${hasSwitch ? `?opcao=${opcao}` : ""}`)}>
          Ver {next.name} <ArrowRight />
        </button>
      </div>
    </motion.main>
  );
}
