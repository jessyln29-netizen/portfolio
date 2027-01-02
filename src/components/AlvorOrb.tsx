import { useEffect, useRef } from "react";

// A esfera de pontos da IA do Alvor (mesma animação do protótipo).
const N = 900;
const PTS = Array.from({ length: N }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), t = i * 2.39996323;
  return [r * Math.cos(t), y, r * Math.sin(t)];
});

export default function AlvorOrb({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current, x = c?.getContext("2d");
    if (!c || !x) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const draw = (ms: number) => {
      const t = still ? 1 : ms / 1000, w = c.clientWidth, d = Math.min(2, devicePixelRatio || 1);
      if (c.width !== Math.round(w * d)) c.width = c.height = Math.round(w * d);
      const S = c.width, h = S / 2, R = h * 0.72, sp = t * 0.8, cs = Math.cos(t * 0.38), sn = Math.sin(t * 0.38), small = w < 80;
      x.clearRect(0, 0, S, S);
      const g = x.createRadialGradient(h, h, 0, h, h, h);
      g.addColorStop(0, "#F15A3A66"); g.addColorStop(0.6, "#F15A3A22"); g.addColorStop(1, "#F15A3A00");
      x.fillStyle = g; x.fillRect(0, 0, S, S);
      for (let i = 0; i < N; i += small ? 3 : 1) {
        const [px, py, pz] = PTS[i];
        const k = 1 + 0.11 * (Math.sin(px * 4 + sp * 1.7) + Math.sin(py * 5 - sp * 1.3) + Math.sin(pz * 3 + sp)) * 0.7;
        const X = (px * cs + pz * sn) * k, Z = (pz * cs - px * sn) * k, Y = py * k, depth = (Z + 1.3) / 2.6;
        const r = d * (small ? 1.1 : 1.6) * (0.4 + depth);
        x.globalAlpha = Math.max(0.2, Math.min(1, depth * depth * 2.2));
        x.fillStyle = Y + X * 0.4 > -0.15 ? "#F15A3A" : "#FFB08A";
        x.fillRect(h + X * R - r / 2, h + Y * R - r / 2, r, r);
      }
      x.globalAlpha = 1;
      if (!still) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <canvas ref={ref} className="alv-orb" role="img" aria-label={label} />;
}
