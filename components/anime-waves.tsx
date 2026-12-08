// Anime-style breaking wave: a row of crests whose lips roll forward and hook back in.
function crest(n: number, y0: number, h: number, phase: number) {
  const w = 1600 / n
  let d = `M0 ${y0}`
  for (let i = 0; i < n; i++) {
    const x = i * w
    const hh = h * (0.8 + 0.4 * Math.abs(Math.sin(i * 1.7 + phase)))
    const p = (a: number, b: number) => `${(x + a * w).toFixed(1)} ${(y0 - b * hh).toFixed(1)}`
    d += ` C${p(0.3, 0)} ${p(0.45, 1)} ${p(0.72, 1)} C${p(0.92, 1)} ${p(0.98, 0.62)} ${p(0.86, 0.5)}`
    d += ` C${p(0.78, 0.44)} ${p(0.74, 0.62)} ${p(0.8, 0.66)} C${p(0.86, 0.4)} ${p(0.92, 0.08)} ${p(1, 0)}`
  }
  return `${d} V20000 H0 Z` // runs past the box so short layers still fill down to the bottom
}

const SHAPES = [crest(5, 170, 120, 0.6), crest(4, 190, 150, 2.1), crest(3, 210, 190, 1.2)]
const OCEAN = [['#2f9fc4', '#0b3f5c'], ['#3fc0e0', '#0f5578'], ['#6fdcf0', '#12699a']]

// Three wave layers, back to front; animate them by layerClassName.
export function AnimeWaves({ id, className, layerClassName, colors = OCEAN }: { id: string; className: string; layerClassName: string; colors?: string[][] }) {
  return (
    <div className={className} aria-hidden="true">
      {SHAPES.map((d, i) => (
        <svg key={i} className={`anime-wave ${layerClassName}`} viewBox="0 0 1600 1000" preserveAspectRatio="none">
          <defs>
            <linearGradient id={`${id}-${i}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1000">
              <stop offset="0.05" stopColor={colors[i][0]} />
              <stop offset="0.5" stopColor={colors[i][1]} />
            </linearGradient>
          </defs>
          <g className="anime-wave-swell">
            <path d={d} fill={`url(#${id}-${i})`} />
            <path d={d} className="anime-wave-shine" transform="translate(0 26)" />
            <path d={d} className="anime-wave-foam" />
          </g>
        </svg>
      ))}
    </div>
  )
}
