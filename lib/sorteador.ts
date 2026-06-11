// Geometria da roleta e sorteio — lógica pura, sem React.

export const COLORS = [
  "#ef4444", "#f59e0b", "#22c55e", "#06b6d4",
  "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6",
];

export function colorAt(index: number): string {
  return COLORS[index % COLORS.length];
}

/** Ponto na circunferência com 0° no topo e sentido horário. */
function point(cx: number, cy: number, r: number, deg: number): [number, number] {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

/** Caminho SVG de uma fatia (de startDeg a endDeg, topo = 0°, horário). */
export function slicePath(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const [x0, y0] = point(cx, cy, r, startDeg);
  const [x1, y1] = point(cx, cy, r, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 ${largeArc} 1 ${x1} ${y1} Z`;
}

/** Posição do rótulo no meio da fatia, a 60% do raio. */
export function labelPos(cx: number, cy: number, r: number, midDeg: number): [number, number] {
  return point(cx, cy, r * 0.6, midDeg);
}

/**
 * Calcula a rotação final pra a roleta parar com o vencedor sob o ponteiro
 * (topo). Adiciona várias voltas pra dar o efeito de giro.
 */
export function spinTo(winner: number, count: number, currentRotation: number): number {
  const seg = 360 / count;
  const center = winner * seg + seg / 2; // ângulo do centro da fatia vencedora
  const base = (currentRotation % 360 + 360) % 360;
  // Quanto girar (sempre pra frente) pra trazer o centro ao topo.
  const needed = (360 - center - base + 360) % 360;
  return currentRotation + 360 * 5 + needed; // 5 voltas + ajuste
}
