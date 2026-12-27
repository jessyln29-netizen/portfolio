import Reveal from "./Reveal";
import huile from "../assets/se-ger-huile.webp";
import capsulas from "../assets/se-ger-capsulas.webp";
import essence from "../assets/se-ger-essence.webp";
import modelo from "../assets/se-ger-modelo-capsulas.webp";
import folhas from "../assets/se-ger-folhas.webp";
import retrato from "../assets/se-ger-retrato.webp";
import marca from "../assets/se-ger-retrato-marca.webp";
import agua from "../assets/se-ger-agua.webp";
import caixa from "../assets/se-ger-caixa.webp";
import rotulo from "../assets/se-ger-rotulo.webp";

const grupos = [
  {
    t: "Produto",
    d: "Fundo creme e luz suave, para vitrine e página de produto.",
    fotos: [
      { img: huile, alt: "Frasco conta-gotas do Huile Cellulaire em fundo creme" },
      { img: capsulas, alt: "Pote de cápsulas Complément Cellulaire em fundo creme" },
      { img: essence, alt: "Mão segurando a Essence Tonique diante de uma sombra de janela" },
    ],
  },
  {
    t: "Gente",
    d: "Pele com textura, em gestos de uso.",
    fotos: [
      { img: modelo, alt: "Mulher sorrindo com uma cápsula e o pote da Serene" },
      { img: folhas, alt: "Mulher entre folhas aplicando o sérum com o conta-gotas" },
      { img: retrato, alt: "Retrato de mulher com ramos de oliveira e parede texturizada" },
    ],
  },
  {
    t: "Cena",
    d: "Imagens de atmosfera para hero, vídeo e blocos de destaque.",
    fotos: [
      { img: marca, alt: "Retrato de mulher com sardas e o logotipo Serene no canto" },
      { img: agua, alt: "Frasco do sérum entre pedras, ramos de oliveira e respingos de água" },
      { img: caixa, alt: "Caixa de entrega com os produtos e um cartão de agradecimento" },
    ],
  },
];

/** Imagens da Serene geradas no Gemini. */
export default function SereneImagens() {
  return (
    <div className="se-ger">
      {grupos.map((g) => (
        <Reveal key={g.t} className="se-grupo">
          <p>
            <b>{g.t}.</b> {g.d}
          </p>
          <div>
            {g.fotos.map((f) => (
              <img key={f.alt} src={f.img} alt={f.alt} loading="lazy" />
            ))}
          </div>
        </Reveal>
      ))}
      <Reveal className="se-confere">
        <img src={rotulo} alt="Rótulo antes e depois da correção: o texto trocado pela geração volta a ser Sérum Régénérant" loading="lazy" />
        <div>
          <h3>Toda imagem passa por conferência</h3>
          <p>
            A geração erra justamente nos detalhes pequenos. Nesta foto, o nome do sérum saiu escrito errado (à esquerda).
            Corrigi só essa linha do rótulo, sem mexer no resto da imagem (à direita).
          </p>
        </div>
      </Reveal>
    </div>
  );
}
