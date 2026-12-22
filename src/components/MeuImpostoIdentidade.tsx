import { useState } from "react";
import Reveal from "./Reveal";
import tablet from "../assets/mi-tablet.webp";
import v1 from "../assets/mi-v1.webp";
import v2 from "../assets/mi-v2.webp";
import v3 from "../assets/mi-v3.webp";

const cores = [
  { nome: "Azul", hex: "#1746EA", uso: "Fundo de todo o site", peso: 5, tinta: "#fff" },
  { nome: "Azul profundo", hex: "#0D2FAE", uso: "Perguntas", peso: 2.2, tinta: "#fff" },
  { nome: "Branco", hex: "#FFFFFF", uso: "Respostas", peso: 2.2, tinta: "#191E28" },
  { nome: "Cinza", hex: "#EEF0F4", uso: "Exemplos e avisos", peso: 1.4, tinta: "#191E28" },
  { nome: "Grafite", hex: "#191E28", uso: "Texto", peso: 1, tinta: "#fff" },
];

const perfis = [
  { nome: "MEI", sub: "Guia fixa por mês", hoje: "R$ 82,05", novo: "R$ 89,15", frase: "Comércio, cerca de R$ 7,10 a mais" },
  { nome: "Simples Nacional", sub: "DAS varia com a venda", hoje: "R$ 3.225", novo: "R$ 3.225", frase: "Exemplo com R$ 20 mil por mês" },
];

const evolucao = [
  { img: v1, alt: "Primeira versão, em amarelo de cupom fiscal", t: "Cupom amarelo", d: "Chamava atenção, mas pesava para um tema que já assusta." },
  { img: v2, alt: "Segunda versão, azul, com uma impressora soltando um cupom", t: "Impressora azul", d: "A cor encontrou o tom. A impressora ainda falava só do papel." },
  { img: v3, alt: "Versão atual, azul, com um tablet e cartões de vidro", t: "Tablet e vidro", d: "Mostra o próprio simulador e todos os perfis de uma vez." },
];

const Cupom = ({ size = 26, traco = "#1746EA" }: { size?: number; traco?: string }) => (
  <svg width={size} height={(size * 30) / 26} viewBox="0 0 26 30" aria-hidden="true">
    <path d="M2 1h22v27l-3.7-3-3.6 3-3.7-3-3.7 3-3.6-3L2 28z" fill="#fff" />
    <path d="M7 8h12M7 13h12M7 18h7" stroke={traco} strokeWidth="2.4" />
  </svg>
);

/** Painel de identidade visual do Meu Imposto. */
export default function MeuImpostoIdentidade() {
  const [copiado, setCopiado] = useState("");
  const [perfil, setPerfil] = useState(0);
  const p = perfis[perfil];
  const copiar = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiado(hex);
    setTimeout(() => setCopiado(""), 1200);
  };

  return (
    <div className="mi-id">
      <Reveal className="mi-grid">
        <div className="mi-tile mi-marca">
          <Cupom size={92} />
          <div>
            <strong>Meu imposto</strong>
            <p>Um cupom fiscal: o papel que todo brasileiro já conhece.</p>
          </div>
        </div>

        <div className="mi-tile mi-imagem">
          <img src={tablet} alt="Tablet com o simulador e cartões de vidro para cada perfil" loading="lazy" />
        </div>

        <div className="mi-cores" role="group" aria-label="Paleta. Toque para copiar o código da cor">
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

        <div className="mi-tile mi-tipo">
          <span className="mi-valor">R$ 89,15</span>
          <p className="mi-frase">Quanto entra por mês, em média?</p>
          <p className="mi-corpo">
            Inter Tight em três pesos. No resultado, o valor é o maior elemento, e a explicação fica curta logo abaixo.
          </p>
          <div className="mi-pesos">
            <span style={{ fontWeight: 700 }}>Bold para valores</span>
            <span style={{ fontWeight: 600 }}>Semibold para títulos</span>
            <span style={{ fontWeight: 400 }}>Regular para textos</span>
          </div>
        </div>

        <div className="mi-tile mi-comp">
          <div className="mi-ops" role="group" aria-label="Exemplo do componente de escolha">
            {perfis.map((x, i) => (
              <button type="button" key={x.nome} aria-pressed={i === perfil} onClick={() => setPerfil(i)}>
                {x.nome}
                <small>{x.sub}</small>
              </button>
            ))}
          </div>
          <div className="mi-cupom" aria-live="polite">
            <div><span>Hoje</span><b>{p.hoje}</b></div>
            <div><span>Em 2027</span><b className="mi-novo">{p.novo}</b></div>
            <p>{p.frase}</p>
          </div>
        </div>
      </Reveal>

      <Reveal className="mi-regras">
        <div>
          <h3>Azul pergunta, branco responde</h3>
          <p>As perguntas ficam no azul profundo e o resultado no branco. A cor diz onde a pessoa está na conta.</p>
        </div>
        <div>
          <h3>O cupom aparece em tudo</h3>
          <p>A borda serrilhada abre o rodapé e as linhas tracejadas separam os exemplos, como em uma nota de papel.</p>
        </div>
        <div>
          <h3>Contraste para ler números</h3>
          <p>O branco sobre o azul tem contraste de 6,8 para 1, acima do mínimo de 4,5 da WCAG AA para textos.</p>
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
