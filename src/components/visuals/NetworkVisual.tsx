// Red abstracta: nodos que convergen en el símbolo. No es un mapa de dos
// países; representa una infraestructura. Las animaciones son CSS y se
// detienen con `prefers-reduced-motion` (queda la versión estática).

const NODES = [
  { x: 70, y: 120 },
  { x: 150, y: 60 },
  { x: 290, y: 40 },
  { x: 440, y: 70 },
  { x: 540, y: 150 },
  { x: 555, y: 290 },
  { x: 520, y: 440 },
  { x: 420, y: 540 },
  { x: 280, y: 560 },
  { x: 150, y: 520 },
  { x: 60, y: 420 },
  { x: 45, y: 280 },
] as const;

const CENTER = { x: 300, y: 300 };

export function NetworkVisual({ label, caption }: { label: string; caption: string }) {
  return (
    <figure className="relative">
      <div className="relative aspect-square overflow-hidden rounded-card bg-accent text-white">
        <svg
          viewBox="0 0 600 600"
          role="img"
          aria-label={label}
          className="absolute inset-0 size-full animate-float"
        >
          <g fill="none" stroke="currentColor" strokeLinecap="round">
            {/* Anillos de fondo */}
            <circle cx={CENTER.x} cy={CENTER.y} r={120} strokeOpacity={0.18} />
            <circle cx={CENTER.x} cy={CENTER.y} r={210} strokeOpacity={0.12} />
            <circle cx={CENTER.x} cy={CENTER.y} r={285} strokeOpacity={0.08} />
            {/* Enlaces entre nodos vecinos */}
            {NODES.map((node, i) => {
              const next = NODES[(i + 1) % NODES.length]!;
              return (
                <line
                  key={`ring-${i}`}
                  x1={node.x}
                  y1={node.y}
                  x2={next.x}
                  y2={next.y}
                  strokeOpacity={0.22}
                  strokeWidth={1}
                />
              );
            })}
            {/* Trayectorias de valor hacia el núcleo */}
            {NODES.map((node, i) => (
              <line
                key={`route-${i}`}
                x1={node.x}
                y1={node.y}
                x2={CENTER.x}
                y2={CENTER.y}
                strokeWidth={1.5}
                strokeOpacity={0.55}
                strokeDasharray="4 8"
                className="animate-route-flow"
                style={{ animationDelay: `${(i % 4) * -0.6}s` }}
              />
            ))}
          </g>
          {NODES.map((node, i) => (
            <circle
              key={`node-${i}`}
              cx={node.x}
              cy={node.y}
              r={i % 3 === 0 ? 7 : 5}
              fill="currentColor"
              className="animate-node-pulse"
              style={{ animationDelay: `${i * -0.45}s` }}
            />
          ))}
          {/* Núcleo: el símbolo de ARKHA */}
          <circle cx={CENTER.x} cy={CENTER.y} r={78} fill="#fff" />
          <svg x={CENTER.x - 42} y={CENTER.y - 38} width={84} height={76} viewBox="280 300 695 625" fill="#1000ff" stroke="#1000ff" strokeWidth={16} strokeLinejoin="round">
            <path d="M627 326L950 884L936 902L663 790L659 703L768 745L627 536L486 745L596 703L592 790L318 902L304 884Z" />
          </svg>
        </svg>
      </div>
      <figcaption className="mt-3 text-[0.9375rem] text-ink-muted">{caption}</figcaption>
    </figure>
  );
}
