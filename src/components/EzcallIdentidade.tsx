import { useState } from "react";
import Reveal from "./Reveal";
import claro from "../assets/ez6-detalhe.webp";
import escuro from "../assets/ez6-detalhe-escuro.webp";
import antes from "../assets/ez-v-antes.webp";

const cores = [
  { nome: "Verde marca", hex: "#0E7E4E", uso: "Botões e ações", peso: 2.4, tinta: "#FFFFFF" },
  { nome: "Verde pressionado", hex: "#15593B", uso: "Hover e clique", peso: 1.4, tinta: "#FFFFFF" },
  { nome: "Verde no escuro", hex: "#27F795", uso: "Marca no modo escuro", peso: 1.6, tinta: "#0B2A1C" },
  { nome: "Verde claro", hex: "#E9F4EF", uso: "Seleção e destaque", peso: 1.4, tinta: "#15593B" },
  { nome: "Superfície", hex: "#FDFDFD", uso: "Menu no modo claro", peso: 1.6, tinta: "#030303" },
  { nome: "Borda", hex: "#E5E5E5", uso: "Divisórias", peso: 1.1, tinta: "#030303" },
  { nome: "Texto suave", hex: "#737373", uso: "Apoio e rótulos", peso: 1.1, tinta: "#FFFFFF" },
  { nome: "Card escuro", hex: "#151515", uso: "Cards no modo escuro", peso: 1.4, tinta: "#FFFFFF" },
];

const desfechos = [
  { chip: "Venda fechada", cor: "#39DDA2", tinta: "#0B3B2A", nome: "Julio M.", dur: "1min 52s", resumo: "Fechou o iPhone 17 Pro Max. Quitação explicada e cartão validado na ligação." },
  { chip: "Em negociação", cor: "#6691FF", tinta: "#0D1F52", nome: "Ana P.", dur: "4min 10s", resumo: "Pediu para comparar parcelas. Retorno combinado para amanhã à tarde." },
  { chip: "Retornar", cor: "#FFD361", tinta: "#4A3600", nome: "Carlos R.", dur: "0min 48s", resumo: "Estava dirigindo. Pediu para ligar depois das 18h." },
  { chip: "Perdida", cor: "#FF607D", tinta: "#4D0A18", nome: "Marina S.", dur: "2min 05s", resumo: "Achou a parcela alta e desistiu. Trava: valor da entrada." },
];

const evolucao = [
  { img: antes, alt: "Primeira versão do detalhe da ligação, em azul, sem menu lateral com marca", t: "Primeira versão", d: "Tudo funcionava, mas a tela ainda tinha cara de protótipo: azul genérico e sem a marca do EzCall." },
  { img: claro, alt: "Detalhe da ligação na versão atual, com menu lateral, marca verde e trilha de navegação", t: "Interface refinada", d: "Menu com a marca, trilha de navegação, abas com contador e o verde como cor de ação." },
  { img: escuro, alt: "Detalhe da ligação no modo escuro, com o verde mais aceso", t: "Modo escuro", d: "Os mesmos tokens com outra superfície. O verde acende para manter o contraste." },
];

const lacunas = [
  "O fundo cinza do app (#EBEBEB) estava escrito direto no código, sem token.",
  "A fonte dos títulos (Vinila) não era carregada, e os headings caíam no fallback.",
  "Texto de 12 px era usado no produto, mas não existia na escala de tipografia.",
  "Status de pedido usavam cores fora da paleta. Propus remapear tudo para marca, feedback e neutros.",
];

function Logo() {
  return (
    <span className="ezi-logo">
      <span className="ezi-logo-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2a9 9 0 0 1 9 9" />
          <path d="M13 6a5 5 0 0 1 5 5" />
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      </span>
      <span className="ezi-logo-txt">
        <b>ezcall</b>
        <small>por EzPag</small>
      </span>
    </span>
  );
}

/** Style guide do EzCall, no formato do style guide da Serene. */
export default function EzcallIdentidade() {
  const [copiado, setCopiado] = useState("");
  const [tema, setTema] = useState<"claro" | "escuro">("claro");
  const [sel, setSel] = useState(0);
  const d = desfechos[sel];
  const copiar = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiado(hex);
    setTimeout(() => setCopiado(""), 1200);
  };

  return (
    <div className="mi-id ezi-id">
      <Reveal className="mi-grid">
        <div className="mi-tile ezi-marca">
          <Logo />
          <p>
            O EzCall usa o EZUI v2, o design system da EzPag, com a marca em verde. No modo escuro o verde fica mais
            aceso para manter o contraste.
          </p>
        </div>

        <div className={`mi-tile ezi-imagem ezi-${tema}`}>
          <img
            src={tema === "claro" ? claro : escuro}
            alt={tema === "claro" ? "Detalhe da ligação no modo claro" : "Detalhe da ligação no modo escuro"}
            loading="lazy"
          />
          <div className="ezi-tema" role="group" aria-label="Tema do protótipo">
            <button type="button" aria-pressed={tema === "claro"} onClick={() => setTema("claro")}>Claro</button>
            <button type="button" aria-pressed={tema === "escuro"} onClick={() => setTema("escuro")}>Escuro</button>
          </div>
        </div>

        <div className="mi-cores ezi-cores" role="group" aria-label="Paleta. Toque para copiar o código da cor">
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

        <div className="mi-tile ezi-tipo">
          <span className="ezi-aa">Aa</span>
          <p className="ezi-titulo">Fechou o iPhone 17 Pro Max</p>
          <p className="ezi-corpo">
            Vinila Bold na marca e nos títulos de tela. Inter no resto: transcrição, tabelas e rótulos, com números
            tabulares para durações e valores.
          </p>
          <div className="ezi-pesos">
            <span style={{ fontWeight: 700 }}>Bold 700</span>
            <span style={{ fontWeight: 500 }}>Medium 500</span>
            <span style={{ fontWeight: 400 }}>Regular 400</span>
            <span className="ezi-num">1min 52s · US$ 62</span>
          </div>
        </div>

        <div className="mi-tile ezi-comp">
          <p className="ezi-pergunta">Como terminou a ligação?</p>
          <div className="ezi-chips" role="group" aria-label="Exemplo do selo de desfecho">
            {desfechos.map((x, i) => (
              <button type="button" key={x.chip} aria-pressed={i === sel} onClick={() => setSel(i)}>
                <i style={{ background: x.cor }} />
                {x.chip}
              </button>
            ))}
          </div>
          <div className="ezi-ligacao" aria-live="polite">
            <div className="ezi-ligacao-top">
              <b>{d.nome}</b>
              <span className="ezi-badge" style={{ background: d.cor, color: d.tinta }}>{d.chip}</span>
              <em>{d.dur}</em>
            </div>
            <small>Resumo gerado por IA</small>
            <p>{d.resumo}</p>
          </div>
        </div>

        <div className="mi-tile ezi-ui">
          <div>
            <span className="ezi-btn">Exportar</span>
            <small>Ação principal, raio de 6 px</small>
          </div>
          <div>
            <span className="ezi-seg"><b>Vendas <i>6</i></b><span>Cobrança <i>5</i></span></span>
            <small>Abas com contador</small>
          </div>
          <div>
            <span className="ezi-campo">Buscar nesta ligação</span>
            <small>Campo, raio de 8 px</small>
          </div>
          <div>
            <span className="ezi-trilha">Ezcall <span>›</span> <b>Ligações</b></span>
            <small>Trilha de navegação</small>
          </div>
        </div>
      </Reveal>

      <Reveal className="mi-regras">
        <div>
          <h3>O verde é o lugar de agir</h3>
          <p>Botão principal, aba ativa e foco. O branco sobre o verde da marca tem contraste de 5,1 para 1, acima do mínimo de 4,5 da WCAG AA.</p>
        </div>
        <div>
          <h3>A cor conta o desfecho</h3>
          <p>Verde-água, azul, amarelo e rosa só aparecem nos selos de desfecho. Assim quem gere o time bate o olho na lista e vê como as ligações terminaram.</p>
        </div>
        <div>
          <h3>Escuro de verdade</h3>
          <p>Menu em preto, cards em #151515 e o verde acende para #27F795, com contraste de 12,9 para 1. Não é só inverter as cores.</p>
        </div>
      </Reveal>

      <Reveal className="mi-evo">
        <h3>Como a interface chegou até aqui</h3>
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

      <Reveal className="ezi-lacunas">
        <h3>O que levantei no sistema</h3>
        <ul>
          {lacunas.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
