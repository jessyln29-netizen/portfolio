import { useState } from "react";

const base = "/prototipos/alvor/apresentacao";
const slides = [
  "E se você não precisasse abrir o app do seu banco?",
  "Hoje a pessoa trabalha para o app",
  "Tem gente perto, e o espaço está no formato",
  "Dinheiro, adoção e risco",
  "Menos interface no centro, não interface nenhuma",
  "Um banco que você chama sem abrir o app",
  "O pedido vira tela",
  "Mãos ocupadas? É só chamar",
  "Quanto maior o risco, maior a confirmação",
  "O que ainda precisa ser provado",
];

export default function AlvorDeck() {
  const [n, setN] = useState(0);
  const go = (d: number) => setN((n + d + slides.length) % slides.length);
  return (
    <div className="alv-deck" onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
      <img src={`${base}/${n + 1}.webp`} alt={slides[n]} width={1600} height={900} onClick={() => go(1)} />
      <div className="alv-deck-nav">
        <button type="button" onClick={() => go(-1)} aria-label="Slide anterior">‹</button>
        <span aria-live="polite" data-no-tr>{n + 1} / {slides.length}</span>
        <button type="button" onClick={() => go(1)} aria-label="Próximo slide">›</button>
        <a href={`${base}/alvor-estudo.pdf`} target="_blank" rel="noreferrer">Abrir em PDF</a>
      </div>
    </div>
  );
}
