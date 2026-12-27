import Reveal from "./Reveal";
import moodboard from "../assets/se-ref-moodboard.webp";
import pinterest from "../assets/se-ref-pinterest.webp";
import landbook from "../assets/se-ref-landbook.webp";

const refs = [
  { img: pinterest, alt: "Busca por skincare site no Pinterest, com várias páginas de marcas de cuidado com a pele", t: "Pinterest", d: "Clima: pele real em close, luz quente, tons terrosos e produto com espaço em volta." },
  { img: landbook, alt: "Busca por skincare no Landbook, com páginas iniciais de lojas de cuidado com a pele", t: "Landbook", d: "Estrutura: hero com rosto, vitrine em linha e blocos grandes de foto entre as seções." },
];

/** Painel de referências da Serene. */
export default function SereneReferencias() {
  return (
    <Reveal className="se-refs">
      <figure className="se-mood">
        <img src={moodboard} alt="Moodboard com retratos, frascos sobre travertino, ramos de oliveira e sombras de folhas" loading="lazy" />
        <figcaption>Moodboard: travertino, oliveira, sombra lateral e pele sem filtro.</figcaption>
      </figure>
      <div className="se-duas">
        {refs.map((r) => (
          <figure key={r.t}>
            <img src={r.img} alt={r.alt} loading="lazy" />
            <figcaption>
              <b>{r.t}</b> {r.d}
            </figcaption>
          </figure>
        ))}
      </div>
    </Reveal>
  );
}
