import AlvorDeck from "../components/AlvorDeck";
import { Fragment } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { CaseHeaderA } from "../components/CaseHeader";
import { motion } from "framer-motion";
import { getProject, projects, aiProjects, methodProjects, featuredProjects, type CaseSection } from "../data/projects";
import Reveal from "../components/Reveal";
import DesignSystemShowcase from "../components/DesignSystemShowcase";
import RaceOnStyleGuide from "../components/RaceOnStyleGuide";
import AppEzpagStyleGuide from "../components/AppEzpagStyleGuide";
import EzuiStyleGuide from "../components/EzuiStyleGuide";
import EnviaStyleGuide from "../components/EnviaStyleGuide";
import MeuImpostoIdentidade from "../components/MeuImpostoIdentidade";
import SereneIdentidade from "../components/SereneIdentidade";
import EzcallIdentidade from "../components/EzcallIdentidade";
import AntifraudeIdentidade from "../components/AntifraudeIdentidade";
import { AlvorEstudo, AlvorMercado, AlvorFontes } from "../components/AlvorEstudo";
import { AlvorIdentidade, AlvorReferencias, AlvorImagens } from "../components/AlvorDesign";
import DeployFlow from "../components/DeployFlow";
import SereneReferencias from "../components/SereneReferencias";
import SereneImagens from "../components/SereneImagens";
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
  const isFeatured = featuredProjects.some((p) => p.id === project.id);
  const all = [...featuredProjects, ...methodProjects, ...aiProjects, ...projects];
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
      {(() => {
        const H = CaseHeaderA;
        const go = (p: { id: string }) => navigate(`/projeto/${p.id}`);
        return (
          <H
            key={project.id}
            project={project}
            index={index}
            total={all.length}
            onBack={() => navigate(isFeatured ? "/#alvor" : isMethod ? "/#metodos-ia" : isAi ? "/#projetos-ia" : "/#trabalho")}
            onPrev={() => go(all[(index - 1 + all.length) % all.length])}
            onNext={() => go(next)}
          />
        );
      })()}

      {rich ? (
        <>
          {project.sections!.map((s, i) => (
            <Fragment key={i}>
              <CaseSectionBlock s={s} />
              {s.board === "meu-imposto" && <MeuImpostoIdentidade />}
              {s.board === "serene-referencias" && <SereneReferencias />}
              {s.board === "serene-identidade" && <SereneIdentidade />}
              {s.board === "serene-imagens" && <SereneImagens />}
              {s.board === "ezcall-identidade" && <EzcallIdentidade />}
              {s.board === "antifraude-identidade" && <AntifraudeIdentidade />}
              {s.board === "alvor-apresentacao" && <AlvorDeck />}
              {s.board === "alvor-estudo" && <AlvorEstudo />}
              {s.board === "alvor-mercado" && <AlvorMercado />}
              {s.board === "alvor-identidade" && <AlvorIdentidade />}
              {s.board === "alvor-referencias" && <AlvorReferencias />}
              {s.board === "alvor-imagens" && <AlvorImagens />}
              {s.board === "alvor-fontes" && <AlvorFontes />}
              {s.board === "deploy" && <DeployFlow id={project.id} />}
            </Fragment>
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
      {project.designSystem === "appezpag" && <AppEzpagStyleGuide />}
      {project.appCta && <AppCta {...project.appCta} />}

      {project.endCta && (
        <Reveal className="end-cta">
          {project.endCta.title && <p className="end-cta-title">{project.endCta.title}</p>}
          <a
            className="app-cta-btn"
            href={project.endCta.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: project.endCta.accent, color: project.endCta.accentText }}
          >
            {project.endCta.label}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </a>
        </Reveal>
      )}

      <div className="pd-nav-next">
        <button className="back-btn" onClick={() => navigate(`/projeto/${next.id}`)}>
          Ver {next.name} <ArrowRight />
        </button>
      </div>
    </motion.main>
  );
}
