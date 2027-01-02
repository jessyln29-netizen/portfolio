import { useState } from "react";
import Reveal from "./Reveal";
import AlvorOrb from "./AlvorOrb";
import mosaico from "../assets/al-mosaico.webp";
import mulher from "../assets/al-g-mulher.webp";
import homem from "../assets/al-g-homem.webp";
import blazer from "../assets/al-g-mulher-blazer.webp";
import carro from "../assets/al-g-carro-campanha.webp";
import voz from "../assets/al-g-voz-campanha.webp";
import escuro from "../assets/al-g-widgets-escuro.webp";
import claro from "../assets/al-g-widgets-claro.webp";
import evoEstudo from "../assets/al-evo-estudo.webp";
import login from "../assets/al-login.webp";
import siri from "../assets/al-siri.webp";

const referencias = [
  { t: "UXDA, banco conversacional", d: "Esfera viva, saldo discreto no topo, saudação que puxa a conversa e cartão para confirmar o valor." },
  { t: "Apps de IA escuros", d: "Fundo profundo, luz laranja e muito respiro em volta de um único elemento." },
  { t: "Widgets no iPhone", d: "Dois estilos que serviram de base: pontilhado em preto e branco e bege com relevo." },
  { t: "CarPlay", d: "Barra lateral, grade de apps e uma tela de voz sem texto na resposta." },
  { t: "Campanhas de bancos", d: "Itaú com a IA em primeira pessoa e Banco do Brasil com a rotina e a assinatura no fim." },
];

export function AlvorReferencias() {
  return (
    <Reveal className="se-refs">
      <figure className="se-mood">
        <img src={mosaico} alt="Mosaico com as telas do app, os widgets e as peças da campanha do Alvor" loading="lazy" />
        <figcaption>Onde as referências chegaram: telas, widgets e campanha na mesma família.</figcaption>
      </figure>
      <ul className="alv-cards">
        {referencias.map((r) => <li key={r.t}><b>{r.t}</b><span>{r.d}</span></li>)}
      </ul>
    </Reveal>
  );
}

const cores = [
  { nome: "Noite", hex: "#120B0D", uso: "Fundo", peso: 4, tinta: "#FFF1EA" },
  { nome: "Brasa", hex: "#F15A3A", uso: "Ação e esfera", peso: 2.6, tinta: "#1A0C12" },
  { nome: "Pêssego", hex: "#FFB08A", uso: "Luz e destaques", peso: 1.6, tinta: "#1A0C12" },
  { nome: "Terra", hex: "#6D261F", uso: "Profundidade", peso: 1.4, tinta: "#FFF1EA" },
  { nome: "Névoa", hex: "#FFF1EA", uso: "Texto", peso: 1.4, tinta: "#1A0C12" },
  { nome: "Marinho", hex: "#0F172A", uso: "Tema Noite", peso: 1.4, tinta: "#FFF1EA" },
];

const pedidos = [
  { chip: "Saldo", fala: "Qual é o meu saldo?", resposta: "Seu saldo hoje é de R$ 4.280,00." },
  { chip: "Pix", fala: "Pix de 50 para o João.", resposta: "Pix de R$ 50,00 para João. Diga a palavra-chave para confirmar." },
  { chip: "Fatura", fala: "Quanto está a fatura?", resposta: "Sua fatura atual é de R$ 1.240,00." },
];

const evolucao = [
  { img: evoEstudo, alt: "Layout do estudo inicial em lilás e coral, com duas telas", t: "Estudo inicial", d: "Lilás e coral, serifa na fala. A conversa ainda morava só dentro do app." },
  { img: login, alt: "Tela de entrada do protótipo em tons de brasa, com a esfera de pontos", t: "Protótipo em Brasa", d: "Paleta quente, uma só fonte sem serifa e a esfera de pontos como presença." },
  { img: siri, alt: "Conversa por voz com o iPhone bloqueado", t: "Para fora do app", d: "A mesma esfera acompanha a voz no celular bloqueado, nos widgets e no carro." },
];

const nomes = [
  ["Alvor", "Escolhido: a primeira luz do dia"],
  ["Prosa", "Opção na linha de conversa"],
  ["Devir", "Já é nome de editora de jogos"],
  ["Porvir", "Já é usado em educação"],
];

export function AlvorIdentidade() {
  const [copiado, setCopiado] = useState("");
  const [sel, setSel] = useState(0);
  const p = pedidos[sel];
  const copiar = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiado(hex);
    setTimeout(() => setCopiado(""), 1200);
  };

  return (
    <div className="mi-id se-id alv-id">
      <Reveal className="mi-grid">
        <div className="mi-tile se-marca">
          <div className="alv-marca">
            <AlvorOrb label="Ícone do Alvor: a esfera de pontos animada da IA" />
            <strong data-no-tr>alvor</strong>
          </div>
          <p>O ícone é a própria IA: a esfera de pontos em movimento.</p>
        </div>

        <div className="mi-tile se-imagem">
          <img src={carro} alt="Peça da campanha: homem dirigindo, com o texto Controle seu banco sem abrir o app" loading="lazy" />
        </div>

        <div className="mi-cores se-cores" role="group" aria-label="Paleta. Toque para copiar o código da cor">
          {cores.map((c) => (
            <button type="button" key={c.hex} style={{ background: c.hex, color: c.tinta, flexGrow: c.peso }} onClick={() => copiar(c.hex)} title={`Copiar ${c.hex}`}>
              <b>{c.nome}</b>
              <span>{c.uso}</span>
              <em>{copiado === c.hex ? "Copiado" : c.hex}</em>
            </button>
          ))}
        </div>

        <div className="mi-tile se-tipo">
          <span className="se-aa">Aa</span>
          <p className="se-titulo">Seu banco atende pelo nome</p>
          <p className="se-corpo">Inter Tight. Negrito quando o banco fala, leve quando a pessoa fala.</p>
          <div className="se-pesos">
            <span style={{ fontWeight: 300 }}>Light</span>
            <span style={{ fontWeight: 400 }}>Regular</span>
            <span style={{ fontWeight: 700 }}>Bold</span>
          </div>
        </div>

        <div className="mi-tile se-comp">
          <p className="se-pergunta">Peça do seu jeito</p>
          <div className="se-chips" role="group" aria-label="Exemplo de pedido por voz">
            {pedidos.map((c, i) => (
              <button type="button" key={c.chip} aria-pressed={i === sel} onClick={() => setSel(i)}>{c.chip}</button>
            ))}
          </div>
          <div className="alv-fala" aria-live="polite">
            <p>{p.fala}</p>
            <b>{p.resposta}</b>
          </div>
        </div>

        <div className="mi-tile se-ui">
          <div><span className="se-btn se-btn-pri">Falar</span><small>Ação principal</small></div>
          <div><span className="se-btn se-btn-sec">Encerrar</span><small>Ação secundária</small></div>
          <div><span className="se-campo">Fale ou digite</span><small>Barra de conversa</small></div>
          <div><span className="se-ritmo"><i />30 s</span><small>Tempo para desfazer o Pix por voz</small></div>
        </div>
      </Reveal>

      <Reveal className="mi-regras">
        <div><h3>A brasa é o lugar de agir</h3><p>A cor mais quente marca o botão principal e a voz ativa.</p></div>
        <div><h3>Uma presença só</h3><p>A mesma esfera aparece no app, no celular bloqueado, nos widgets e no carro.</p></div>
        <div><h3>Dinheiro com confirmação</h3><p>Nenhum Pix sai sem palavra-chave ou rosto.</p></div>
      </Reveal>

      <Reveal className="mi-evo">
        <h3>Como a identidade chegou até aqui</h3>
        <ol>
          {evolucao.map((e) => (
            <li key={e.t}>
              <img src={e.img} alt={e.alt} loading="lazy" />
              <strong>{e.t}</strong>
              <p>{e.d}</p>
            </li>
          ))}
        </ol>
        <h3>Caminho do nome</h3>
        <ul className="alv-cards">
          {nomes.map(([n, d]) => <li key={n}><b data-no-tr>{n}</b><span>{d}</span></li>)}
        </ul>
      </Reveal>
    </div>
  );
}

const grupos = [
  { t: "Gente", d: "Retratos com luz quente e lateral, fundo escuro e pele com textura.", fotos: [
    { img: mulher, alt: "Retrato de mulher gerado com IA, de frente, em fundo escuro" },
    { img: homem, alt: "Retrato de homem gerado com IA, de frente, em fundo escuro" },
    { img: blazer, alt: "Retrato de mulher de blazer gerado com IA, com linhas de luz" },
  ] },
  { t: "Campanha", d: "A pessoa em uma situação real e uma frase curta.", fotos: [
    { img: carro, alt: "Homem dirigindo, com o texto Controle seu banco sem abrir o app" },
    { img: voz, alt: "Celular com ondas de luz e o texto Peça por voz. Ele resolve" },
    { img: blazer, alt: "Mulher de blazer com ondas de luz" },
  ] },
  { t: "Interface nas peças", d: "Telas e widgets do protótipo, aplicados no material de divulgação.", fotos: [
    { img: escuro, alt: "Widgets do Alvor em estilo escuro" },
    { img: claro, alt: "Widgets do Alvor em bege com relevo" },
    { img: siri, alt: "Conversa com o Alvor na tela de bloqueio" },
  ] },
];

export function AlvorImagens() {
  return (
    <div className="se-ger alv-ger">
      {grupos.map((g) => (
        <Reveal key={g.t} className="se-grupo">
          <p><b>{g.t}.</b> {g.d}</p>
          <div>{g.fotos.map((f) => <img key={f.alt} src={f.img} alt={f.alt} loading="lazy" />)}</div>
        </Reveal>
      ))}
    </div>
  );
}
