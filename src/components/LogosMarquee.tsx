const tools = [
  "Figma",
  "Design System",
  "Discovery",
  "UX Research",
  "Prototipação",
  "Testes de usabilidade",
  "Hotjar",
  "Google Analytics",
  "Testes A/B",
  "Mapeamento de jornadas",
  "Claude",
  "ChatGPT",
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
