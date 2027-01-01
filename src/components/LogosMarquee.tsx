const tools = [
  "Figma",
  "Design System",
  "Discovery",
  "UX Research",
  "Design Engineering",
  "Protótipos em código com IA",
  "Claude",
  "ChatGPT",
  "IA aplicada a produto",
  "Dashboards e indicadores",
  "Testes de usabilidade",
  "Testes A/B",
  "Hotjar",
  "Google Analytics",
  "Mapeamento de jornadas",
  "React + Vite",
  "Vercel",
];

/* Pílulas em loop contínuo: pausa ao passar o mouse e fica parado com movimento reduzido. */
export default function LogosMarquee() {
  return (
    <section className="hx-logos">
      <div className="wrap">
        <h2 className="hx-logos-title">
          Ferramentas &amp; métodos que <span>domino</span>
        </h2>
      </div>
      <div className="pill-marquee" role="region" aria-label="Ferramentas e métodos">
        <div className="pill-track">
          {[0, 1].map((copy) => (
            <ul className="pill-group" key={copy} aria-hidden={copy > 0 ? true : undefined}>
              {tools.map((t) => (
                <li key={t} className="pill-chip">
                  {t}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
