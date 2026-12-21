import Reveal from "./Reveal";

type Item = { year: string; date: string; role: string; school: string; desc: string };

const items: Item[] = [
  {
    year: "2027",
    date: "dez 2026 a dez 2027 · em andamento",
    role: "MBA em Inovação Orientada à Inteligência Artificial e Experiência do Usuário",
    school: "Unifast",
    desc: "Pós-graduação lato sensu: inteligência artificial aplicada à inovação e à experiência do usuário.",
  },
  {
    year: "2026",
    date: "fev 2025 a dez 2026",
    role: "Tecnólogo, Gestão de Produtos",
    school: "Anhanguera Educacional",
    desc: "Formação em gestão de produtos digitais, visão de negócio por trás das decisões de design.",
  },
  {
    year: "2023",
    date: "jan 2022 a ago 2023",
    role: "Pós-graduação Lato Sensu (MBA), UX Research",
    school: "Faculdade de Tecnologia de Curitiba",
    desc: "Operação de pesquisa e liderança em design, método por trás das decisões orientadas a evidência.",
  },
  {
    year: "2019",
    date: "2018 a 2019",
    role: "Graduação, Marketing & Marketing Management",
    school: "Centro Universitário UNA",
    desc: "Comunicação, posicionamento e comportamento do consumidor.",
  },
  {
    year: "2017",
    date: "2016 a 2017",
    role: "Design Gráfico",
    school: "Centro Universitário UNA",
    desc: "Base visual: tipografia, composição e sistemas de identidade.",
  },
];

export default function Formacao() {
  return (
    <section id="formacoes">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 className="section-title">Formação</h2>
          <span className="section-num">07</span>
        </Reveal>
        <div className="edu-timeline">
          {items.map((it, i) => (
            <Reveal key={it.role} delay={Math.min(i * 0.06, 0.3)}>
              <div className="edu-item">
                <div className="edu-when">
                  <strong>{it.year}</strong>
                  <span>{it.date}</span>
                </div>
                <div className="edu-body">
                  <span className="edu-dot" aria-hidden="true" />
                  <h3>{it.role}</h3>
                  <p className="edu-school">{it.school}</p>
                  <p className="edu-desc">{it.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
