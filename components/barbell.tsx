/** Colours follow competition plates: green 10 kg, yellow 15 kg, blue 20 kg, red 25 kg. */
export const PLATES = {
  green: { light: "#3f9a63", base: "#2c7a4b", dark: "#1c5533", height: 168, width: 26 },
  yellow: { light: "#ecc04c", base: "#d6a52b", dark: "#9c7516", height: 220, width: 30 },
  blue: { light: "#4a7fc4", base: "#2f62a6", dark: "#1e4377", height: 272, width: 34 },
  red: { light: "#e2503f", base: "#c62f24", dark: "#8c1d15", height: 272, width: 40 },
} as const

export type Plate = keyof typeof PLATES

/** One end of a loaded bar. The shaft runs off the left edge. */
export function Barbell({ load, className, label }: { load: Plate[]; className?: string; label?: string }) {
  const start = 190
  let x = start
  const plates = load.map((name) => {
    const plate = { name, x, ...PLATES[name] }
    x += plate.width + 4
    return plate
  })
  return (
    <svg viewBox="0 0 480 300" className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={!label}>
      <defs>
        <linearGradient id="steel" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#8f9297" />
          <stop offset="0.35" stopColor="#d9dbde" />
          <stop offset="1" stopColor="#55585d" />
        </linearGradient>
        {Object.entries(PLATES).map(([name, p]) => (
          <linearGradient key={name} id={`plate-${name}`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={p.dark} />
            <stop offset="0.25" stopColor={p.light} />
            <stop offset="0.55" stopColor={p.base} />
            <stop offset="1" stopColor={p.dark} />
          </linearGradient>
        ))}
      </defs>
      <rect x="0" y="143" width="170" height="14" fill="url(#steel)" />
      <rect x="168" y="124" width="18" height="52" rx="3" fill="url(#steel)" />
      <rect x="186" y="137" width="270" height="26" rx="3" fill="url(#steel)" />
      {plates.map((p, i) => (
        <rect key={i} x={p.x} y={150 - p.height / 2} width={p.width} height={p.height} rx="7" fill={`url(#plate-${p.name})`} />
      ))}
      <rect x={x + 2} y="126" width="22" height="48" rx="4" fill="#3a3d41" />
      <rect x={x + 9} y="112" width="8" height="18" rx="3" fill="#55585d" />
    </svg>
  )
}
