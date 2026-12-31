import { useState } from "react";
import Reveal from "./Reveal";
import claro from "../assets/af-novo-dados.webp";
import escuro from "../assets/af-novo-escuro.webp";
import figma from "../assets/af-figma-dados.webp";
import antes from "../assets/af-v-antes.webp";

const cores = [
  { nome: "Verde marca", hex: "#0E7E4E", uso: "Ações e etapa ativa", peso: 2.4, tinta: "#FFFFFF" },
  { nome: "Verde no escuro", hex: "#27F795", uso: "Marca no modo escuro", peso: 1.5, tinta: "#0B2A1C" },
  { nome: "Verde claro", hex: "#E9F4EF", uso: "Etapas e seleção", peso: 1.3, tinta: "#15593B" },
  { nome: "Aprovada", hex: "#16A36A", uso: "Sucesso", peso: 1.3, tinta: "#FFFFFF" },
  { nome: "Revisar", hex: "#B77D00", uso: "Atenção", peso: 1.3, tinta: "#FFFFFF" },
  { nome: "Negada", hex: "#CC3A3A", uso: "Erro e risco", peso: 1.3, tinta: "#FFFFFF" },
  { nome: "Em análise", hex: "#6B35DC", uso: "Informação", peso: 1.3, tinta: "#FFFFFF" },
  { nome: "Painel", hex: "#F8F8F8", uso: "Fundo no modo claro", peso: 1.3, tinta: "#030303" },
  { nome: "Card escuro", hex: "#151515", uso: "Cards no modo escuro", peso: 1.3, tinta: "#FFFFFF" },
];

const faixas = [
  { chip: "Pedido 10482", score: 918, faixa: "Risco baixo", cor: "#16A36A", acao: "Aprovar", nota: "Documentos conferidos, endereço sem alerta e histórico em dia." },
  { chip: "Pedido 10479", score: 612, faixa: "Risco médio", cor: "#B77D00", acao: "Revisar documentos", nota: "Endereço de cobrança com match parcial. Vale pedir um comprovante." },
  { chip: "Pedido 10467", score: 405, faixa: "Risco alto", cor: "#E36A2E", acao: "Abrir pendência com vendas", nota: "CEP em cluster de fraude e selfie com match baixo." },
  { chip: "Pedido 10464", score: 240, faixa: "Crítico", cor: "#CC3A3A", acao: "Negar com motivo", nota: "Dispositivo em lista de bloqueio e documento divergente do titular." },
];

const evolucao = [
  { img: figma, alt: "Etapa de dados iniciais na primeira versão do Figma", t: "Figma", d: "A estrutura nasceu aqui: etapas no topo e o informe de risco fixo na lateral." },
  { img: antes, alt: "Primeira versão do protótipo, com o fluxo em azul e sem menu lateral", t: "Primeiro protótipo", d: "O fluxo já funcionava, mas a tela ainda não tinha menu, trilha de navegação nem a marca." },
  { img: claro, alt: "Versão atual da análise, com menu lateral, marca verde e trilha de navegação", t: "Interface refinada", d: "Menu do painel interno, trilha de navegação, etapas em verde e tema claro e escuro." },
];

/** Polar → ponto no arco do medidor (180° a 0°). */
function ponto(frac: number, r: number) {
  const a = Math.PI * (1 - frac);
  return { x: 100 + r * Math.cos(a), y: 100 - r * Math.sin(a) };
}
function arco(de: number, ate: number, r: number) {
  const p1 = ponto(de, r);
  const p2 = ponto(ate, r);
  return `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} A ${r} ${r} 0 0 1 ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
}

/** Style guide do Antifraude, no formato do style guide da Serene. */
export default function AntifraudeIdentidade() {
  const [copiado, setCopiado] = useState("");
  const [tema, setTema] = useState<"claro" | "escuro">("claro");
  const [sel, setSel] = useState(1);
  const f = faixas[sel];
  const m = ponto(f.score / 1000, 78);
  const copiar = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiado(hex);
    setTimeout(() => setCopiado(""), 1200);
  };

  return (
    <div className="mi-id ezi-id">
      <Reveal className="mi-grid">
        <div className="mi-tile ezi-marca">
          <span className="ezi-logo">
            <span className="ezi-logo-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6zM9 12l2 2 4-4" />
              </svg>
            </span>
            <span className="ezi-logo-txt">
              <b className="afi-nome">Antifraude</b>
              <small>Painel interno EzPag</small>
            </span>
          </span>
          <p>
            O módulo vive no painel interno da EzPag e usa o EZUI v2, com a marca em verde. No modo escuro o verde
            fica mais aceso para manter o contraste.
          </p>
        </div>

        <div className={`mi-tile ezi-imagem ezi-${tema}`}>
          <img
            src={tema === "claro" ? claro : escuro}
            alt={tema === "claro" ? "Análise do pedido no modo claro" : "Análise do pedido no modo escuro"}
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
          <span className="ezi-aa afi-num">842</span>
          <p className="ezi-titulo">Análise do pedido 48246</p>
          <p className="ezi-corpo">
            Inter em toda a interface. Números tabulares para score, valores e prazos, para que as colunas da fila
            se alinhem e o olho compare rápido.
          </p>
          <div className="ezi-pesos">
            <span style={{ fontWeight: 600 }}>Semibold 600</span>
            <span style={{ fontWeight: 500 }}>Medium 500</span>
            <span style={{ fontWeight: 400 }}>Regular 400</span>
            <span className="ezi-num">$ 14.173,00 · 48h 02min</span>
          </div>
        </div>

        <div className="mi-tile ezi-comp afi-comp">
          <p className="ezi-pergunta">Qual é o risco desta ordem?</p>
          <div className="ezi-chips" role="group" aria-label="Exemplo do medidor de risco">
            {faixas.map((x, i) => (
              <button type="button" key={x.chip} aria-pressed={i === sel} onClick={() => setSel(i)}>
                <i style={{ background: x.cor }} />
                {x.chip}
              </button>
            ))}
          </div>
          <div className="ezi-ligacao afi-risco" aria-live="polite">
            <svg viewBox="0 0 200 112" role="img" aria-label={`Score ${f.score}, ${f.faixa}`}>
              <path d={arco(0, 0.3, 78)} stroke="#CC3A3A" />
              <path d={arco(0.3, 0.5, 78)} stroke="#E36A2E" />
              <path d={arco(0.5, 0.7, 78)} stroke="#F5BD3C" />
              <path d={arco(0.7, 1, 78)} stroke="#16A36A" />
              <circle cx={m.x} cy={m.y} r="8" fill="#fff" stroke="#030303" strokeWidth="4" className="afi-marcador" />
              <text x="100" y="92" textAnchor="middle" className="afi-score">{f.score}</text>
            </svg>
            <div>
              <span className="ezi-badge" style={{ background: f.cor, color: "#fff" }}>{f.faixa}</span>
              <small>Próximo passo</small>
              <b>{f.acao}</b>
              <p>{f.nota}</p>
            </div>
          </div>
        </div>

        <div className="mi-tile ezi-ui">
          <div>
            <span className="ezi-btn">Aprovar pedido</span>
            <small>Ação final, só com tudo resolvido</small>
          </div>
          <div>
            <span className="afi-etapas" aria-hidden="true">
              <i className="ok" /><b className="ok" /><i className="ok" /><b className="ok" /><i className="on" /><b /><i /><b /><i />
            </span>
            <small>Etapas da análise</small>
          </div>
          <div>
            <span className="afi-status">
              <em style={{ background: "#E3F4EA", color: "#0F6B45" }}>Aprovada</em>
              <em style={{ background: "#EFE8FC", color: "#5626B8" }}>Em análise</em>
              <em style={{ background: "#FBF1DC", color: "#7A5300" }}>Revisar</em>
              <em style={{ background: "#FBE6E6", color: "#9E2B2B" }}>Negada</em>
            </span>
            <small>Status da ordem</small>
          </div>
          <div>
            <span className="afi-sla">
              <em className="ok">48h 02min</em>
              <em className="bad">09h 45min</em>
            </span>
            <small>Prazo da fila, com cor de alerta</small>
          </div>
        </div>
      </Reveal>

      <Reveal className="mi-regras">
        <div>
          <h3>O risco nunca sai da tela</h3>
          <p>O informe de risco fica fixo na lateral em todas as etapas. O analista decide olhando o score, as pendências e os alertas ao mesmo tempo.</p>
        </div>
        <div>
          <h3>Status tem cor fixa</h3>
          <p>Aprovada, em análise, revisar e negada usam sempre as mesmas cores, na fila, na análise e na visão geral. O verde da marca fica só para agir.</p>
        </div>
        <div>
          <h3>Escuro para o dia inteiro</h3>
          <p>Quem analisa passa horas na fila. No escuro, os cards ficam em #151515 e o verde acende para #27F795, com contraste de 12,9 para 1.</p>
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
    </div>
  );
}
