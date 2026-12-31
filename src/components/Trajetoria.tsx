import Reveal from "./Reveal";

type Item = { date: string; role: string; co?: string; desc: string };

const items: Item[] = [
  {
    date: "Ago 2024 a atual",
    role: "Senior Product Designer e Product Owner",
    co: "· EzPag",
    desc: "Fintech dos EUA, híbrido. Designer e PO do discovery ao acompanhamento da implementação. Liderei o redesenho do Antifraude, usado pelos analistas para avaliar pedidos, e a evolução do EzCall para uma camada de análise com IA. Concebi um modelo de SLA por equipe, baseado na jornada real de cada time. Backlog com user stories e critérios de aceite, Design System no Figma, testes de usabilidade e experimentos A/B.",
  },
  {
    date: "Nov 2023 a Jul 2024",
    role: "UX Designer Pleno",
    co: "· EzPag",
    desc: "Remoto. Pesquisas com usuários e validação de hipóteses, protótipos de baixa a alta fidelidade e manutenção do Design System com as squads.",
  },
  {
    date: "Abr 2022 a Dez 2023",
    role: "UX Designer Pleno (outsourcing)",
    co: "· ilegra",
    desc: "São Paulo, SP. Redesenho do e-commerce B2B da Hypera Pharma, em que farmácias compram da empresa, e design do aplicativo da Ailos, sistema de cooperativas de crédito.",
  },
  {
    date: "Set 2021 a Mar 2022",
    role: "UX Designer Pleno (outsourcing)",
    co: "· Try Consultoria",
    desc: "São Paulo, SP. Telas para as máquinas de cartão da Fiserv, empresa global de meios de pagamento, dos requisitos aos protótipos e validações.",
  },
  {
    date: "Mar 2021 a Set 2021",
    role: "UX Designer Pleno",
    co: "· Genyx Solar Power",
    desc: "Contagem, MG. Design da plataforma B2B criada para aumentar as vendas: o faturamento cresceu 30% após o lançamento. Pesquisa, UX Writing e suporte ao front-end.",
  },
  {
    date: "Abr 2019 a Mar 2021",
    role: "Web Designer e Analista de Marketing",
    co: "· Dom Helder Escola de Direito",
    desc: "Belo Horizonte, MG. Wireframes, landing pages e campanhas de inbound marketing, com foco em usabilidade e conversão. A porta de entrada para produto e design.",
  },
];

export default function Trajetoria() {
  return (
    <section id="trajetoria">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 className="section-title">Trajetória</h2>
          <span className="section-num">06</span>
        </Reveal>
        <div className="timeline">
          {items.map((it, i) => (
            <Reveal className="t-item" key={i} delay={Math.min(i * 0.05, 0.3)}>
              <div className="t-date">{it.date}</div>
              <div>
                <p className="t-role">
                  {it.role} {it.co && <span className="t-co">{it.co}</span>}
                </p>
                <p className="t-desc">{it.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
