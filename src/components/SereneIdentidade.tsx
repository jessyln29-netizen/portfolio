import { useState } from "react";
import Reveal from "./Reveal";
import wordmark from "../assets/se-wordmark.png";
import imagem from "../assets/se-ger-agua.webp";
import essence from "../assets/se-ger-essence.webp";
import huile from "../assets/se-ger-huile.webp";
import capsulas from "../assets/se-ger-capsulas.webp";
import v1 from "../assets/se-v1.webp";
import v2 from "../assets/se-v2.webp";
import v3 from "../assets/se-v3.webp";

const cores = [
  { nome: "Branco", hex: "#FFFFFF", uso: "Fundo do site", peso: 4, tinta: "#212121" },
  { nome: "Travertino", hex: "#F6F3EE", uso: "Superfícies", peso: 3, tinta: "#212121" },
  { nome: "Sálvia", hex: "#8A9F7B", uso: "Botões principais", peso: 2, tinta: "#23201A" },
  { nome: "Accent", hex: "#A28F5D", uso: "Painéis", peso: 1.5, tinta: "#261E12" },
  { nome: "Areia", hex: "#EEC07A", uso: "Destaques", peso: 1.2, tinta: "#261E12" },
  { nome: "Dourado escuro", hex: "#665233", uso: "Apoio em títulos", peso: 1.2, tinta: "#FFFFFF" },
  { nome: "Noite", hex: "#261E12", uso: "Contraste", peso: 1.2, tinta: "#FFFFFF" },
];

const caminhos = [
  { chip: "Hidratação", nome: "Essence Tonique", tipo: "Loção tônica, 150 ml", preco: "R$ 349", img: essence },
  { chip: "Nutrição", nome: "Complément Cellulaire", tipo: "60 cápsulas", preco: "Consulte", img: capsulas },
  { chip: "Viço", nome: "Huile Cellulaire", tipo: "Sérum facial em óleo, 30 ml", preco: "R$ 489", img: huile },
];

const evolucao = [
  { img: v1, alt: "Primeira versão: banner dividido com título serifado e o frasco entre ramos de oliveira", t: "Carrossel de banners", d: "Editorial e bonito, mas com cara de campanha, e a pessoa ficava em segundo plano." },
  { img: v2, alt: "Segunda versão: retrato central com título em fonte serifada e botões escuros", t: "Retrato em primeiro plano", d: "A pele virou o centro. A serifa ainda disputava atenção com o logo." },
  { img: v3, alt: "Versão atual: retrato, título sem serifa e botão verde", t: "Fonte limpa e verde", d: "A serifa ficou só na marca, e o verde passou a indicar onde agir." },
];

/** Style guide da Serene. */
export default function SereneIdentidade() {
  const [copiado, setCopiado] = useState("");
  const [sel, setSel] = useState(0);
  const p = caminhos[sel];
  const copiar = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiado(hex);
    setTimeout(() => setCopiado(""), 1200);
  };

  return (
    <div className="mi-id se-id">
      <Reveal className="mi-grid">
        <div className="mi-tile se-marca">
          <img src={wordmark} alt="Logotipo Serene" />
          <p>A serifa de alto contraste fica só na assinatura, sempre com respiro em volta, sem sombra e sem efeito.</p>
        </div>

        <div className="mi-tile se-imagem">
          <img src={imagem} alt="Frasco do Huile Cellulaire entre ramos de oliveira, pedras e água" loading="lazy" />
        </div>

        <div className="mi-cores se-cores" role="group" aria-label="Paleta. Toque para copiar o código da cor">
          {cores.map((c) => (
            <button
              type="button"
              key={c.hex}
              style={{ background: c.hex, color: c.tinta, flexGrow: c.peso }}
              onClick={() => copiar(c.hex)}
              title={`Copiar ${c.hex}`}
            >
              <b>{c.nome}</b>
              <span>{c.uso}</span>
              <em>{copiado === c.hex ? "Copiado" : c.hex}</em>
            </button>
          ))}
        </div>

        <div className="mi-tile se-tipo">
          <span className="se-aa">Aa</span>
          <p className="se-titulo">A sua pele, no seu tempo</p>
          <p className="se-corpo">
            Manrope nos títulos, em peso médio e com as letras próximas. Inter nos textos, a 15 px e com entrelinha 1,7.
          </p>
          <div className="se-pesos">
            <span style={{ fontWeight: 500 }}>Manrope Medium</span>
            <span style={{ fontWeight: 400, fontFamily: "Inter, sans-serif" }}>Inter Regular</span>
            <span style={{ fontWeight: 600, fontFamily: "Inter, sans-serif" }}>Inter Semibold</span>
          </div>
        </div>

        <div className="mi-tile se-comp">
          <p className="se-pergunta">Por onde começamos?</p>
          <div className="se-chips" role="group" aria-label="Exemplo do componente de necessidade">
            {caminhos.map((c, i) => (
              <button type="button" key={c.chip} aria-pressed={i === sel} onClick={() => setSel(i)}>
                {c.chip}
              </button>
            ))}
          </div>
          <div className="se-produto" aria-live="polite">
            <img src={p.img} alt="" />
            <div>
              <b>{p.nome}</b>
              <span>{p.tipo}</span>
              <em>{p.preco}</em>
            </div>
          </div>
        </div>

        <div className="mi-tile se-ui">
          <div>
            <span className="se-btn se-btn-pri">Ver produtos</span>
            <small>Ação principal</small>
          </div>
          <div>
            <span className="se-btn se-btn-sec">Enviar receita</span>
            <small>Ação secundária</small>
          </div>
          <div>
            <span className="se-campo">Nome ou tipo</span>
            <small>Campo, raio de 6 px</small>
          </div>
          <div>
            <span className="se-ritmo"><i />112 px</span>
            <small>Respiro entre seções (80 px no celular)</small>
          </div>
        </div>
      </Reveal>

      <Reveal className="mi-regras">
        <div>
          <h3>O verde é o lugar de agir</h3>
          <p>Sálvia marca o botão principal. O texto escuro sobre ele tem contraste de 5,6 para 1, acima do mínimo de 4,5 da WCAG AA.</p>
        </div>
        <div>
          <h3>O produto não muda</h3>
          <p>Regra do roteiro: a cena pode mudar, mas o frasco, a tampa e o rótulo não. Foto que foge disso volta para ajuste.</p>
        </div>
        <div>
          <h3>Sacola só para a linha própria</h3>
          <p>Fórmula manipulada não vai para a vitrine com carrinho: ela começa pelo envio da receita.</p>
        </div>
      </Reveal>

      <Reveal className="mi-evo">
        <h3>Como a hero chegou até aqui</h3>
        <ol>
          {evolucao.map((e) => (
            <li key={e.t}>
              <img src={e.img} alt={e.alt} loading="lazy" />
              <strong>{e.t}</strong>
              <p>{e.d}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </div>
  );
}
