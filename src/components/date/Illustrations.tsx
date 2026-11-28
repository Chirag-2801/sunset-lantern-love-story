import type { CSSProperties } from "react";

export function Bouquet({ className = "" }: { className?: string }) {
  const sunflower = (cx: number, cy: number, r = 18) => (
    <g key={`${cx}-${cy}`}>
      {Array.from({ length: 14 }, (_, i) => (
        <ellipse key={i} cx={cx} cy={cy - r * 0.72} rx={r * 0.24} ry={r * 0.62} fill="var(--sunflower)" transform={`rotate(${i * 360 / 14} ${cx} ${cy})`} />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.48} fill="var(--flower-center)" />
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} cx={cx + Math.cos(i * Math.PI / 4) * r * 0.28} cy={cy + Math.sin(i * Math.PI / 4) * r * 0.28} r="1" fill="var(--apricot)" />
      ))}
    </g>
  );
  const tulip = (x: number, y: number) => (
    <g key={`t${x}`}>
      <path d={`M${x - 11} ${y - 23} Q${x - 12} ${y + 4} ${x} ${y + 5} Q${x + 12} ${y + 4} ${x + 11} ${y - 23} L${x + 4} ${y - 17} L${x} ${y - 27} L${x - 4} ${y - 17}Z`} fill="var(--tulip)" />
      <path d={`M${x} ${y + 4} Q${x - 6} ${y - 5} ${x - 4} ${y - 17} M${x} ${y + 4} Q${x + 6} ${y - 5} ${x + 4} ${y - 17}`} fill="none" stroke="var(--tulip-shade)" strokeWidth="1.2" />
    </g>
  );
  return (
    <svg viewBox="0 0 200 240" className={className} role="img" aria-label="A hand-tied bouquet of white tulips and golden sunflowers">
      <g stroke="var(--leaf)" strokeWidth="2.5" fill="none" strokeLinecap="round">
        {[60, 78, 92, 100, 108, 122, 140].map((x, i) => (
          <path key={i} d={`M${x} ${80 + (i % 3) * 8} Q${100 + (x - 100) * 0.3} 150 100 210`} />
        ))}
      </g>
      <g fill="var(--leaf-light)">
        <ellipse cx="62" cy="112" rx="18" ry="7" transform="rotate(-35 62 112)" />
        <ellipse cx="140" cy="110" rx="18" ry="7" transform="rotate(35 140 110)" />
        <ellipse cx="80" cy="130" rx="14" ry="5" transform="rotate(-50 80 130)" />
        <ellipse cx="122" cy="132" rx="14" ry="5" transform="rotate(50 122 132)" />
      </g>
      {tulip(66, 79)}
      {tulip(132, 77)}
      {tulip(91, 54)}
      {tulip(115, 56)}
      {sunflower(98, 88, 22)}
      {sunflower(68, 104, 15)}
      {sunflower(133, 104, 16)}
      {[...Array(9)].map((_, i) => (
        <circle key={i} cx={58 + i * 10.5} cy={48 + Math.abs(4 - i) * 6} r="2.4" fill="var(--cream)" />
      ))}
      <path d="M68 150 L132 150 L118 214 L82 214Z" fill="var(--cream)" opacity=".92" />
      <path d="M68 150 L100 176 L132 150" fill="none" stroke="var(--peach)" strokeWidth="1.5" />
      <path d="M86 176 h28" stroke="var(--coral)" strokeWidth="6" strokeLinecap="round" />
      <path d="M100 176 q-18 4 -22 22 M100 176 q18 4 22 22" stroke="var(--coral)" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="100" cy="176" r="4.5" fill="var(--coral)" />
    </svg>
  );
}

export function Beach({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 420" preserveAspectRatio="xMidYMax slice" className={className} role="img" aria-label="Pebble Beach at sunset, with gentle turquoise waves and a pebble-covered shore">
      <path d="M0 75 Q250 65 500 75 T1000 75 V420 H0Z" fill="var(--ocean)" />
      <path d="M0 115 Q250 100 500 115 T1000 115 V210 H0Z" fill="var(--ocean-deep)" opacity=".35" />
      <path d="M440 80 L560 80 L650 230 L350 230Z" fill="var(--glow)" opacity=".25" />
      <g stroke="var(--cream)" strokeWidth="3" fill="none" opacity=".65">
        <path d="M40 110 Q110 102 180 110 M270 125 Q370 115 470 125 M640 105 Q760 95 880 105" />
        <path d="M70 160 Q170 150 270 160 M500 165 Q620 150 740 165 M800 145 Q880 135 970 145" />
      </g>
      <path d="M0 240 Q230 180 490 233 T1000 215 V420 H0Z" fill="var(--beach-sand)" />
      <path d="M0 240 Q230 180 490 233 T1000 215" stroke="var(--cream)" strokeWidth="12" fill="none" opacity=".8" />
      {Array.from({ length: 65 }, (_, i) => {
        const x = (i * 137 + 21) % 1000;
        const y = 275 + (i * 53 % 140);
        return <ellipse key={i} cx={x} cy={y} rx={5 + i % 8} ry={3 + i % 5} fill={i % 3 === 0 ? "var(--pebble)" : i % 3 === 1 ? "var(--pebble-light)" : "var(--cream)"} transform={`rotate(${i * 23 % 90} ${x} ${y})`} />;
      })}
      <path d="M770 280 q10 -10 20 0 q10 -10 20 0 M175 300 q10 -10 20 0 q10 -10 20 0" stroke="var(--plum)" strokeWidth="2" fill="none" opacity=".4" />
    </svg>
  );
}

export function Cigarettes({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 300" className={className} role="img" aria-label="A Marlboro Red pack and two cigarettes with glowing tips and gently drifting smoke">
      <g className="cigarette-smoke" fill="none" stroke="var(--cream)" strokeWidth="3" strokeLinecap="round">
        <path className="smoke-wisp" d="M262 192 C242 170 285 152 266 130 S240 94 267 65" />
        <path className="smoke-wisp smoke-wisp-delayed" d="M293 226 C316 198 271 174 295 145 S315 104 291 78" />
        <path className="smoke-wisp smoke-wisp-soft" d="M260 187 C279 163 248 146 260 118 S290 87 273 40" />
      </g>
      <g transform="rotate(-8 120 185)">
        <rect x="57" y="109" width="123" height="159" rx="4" fill="var(--tulip)" />
        <path d="M57 109 H180 V168 L118.5 136 L57 168Z" fill="var(--cigarette-red)" />
        <path d="M57 128 H180" stroke="var(--cream)" strokeWidth="1" opacity=".5" />
        <text x="118.5" y="194" textAnchor="middle" fill="var(--flower-center)" fontFamily="Georgia, serif" fontSize="23" fontWeight="bold">Marlboro</text>
        <text x="118.5" y="216" textAnchor="middle" fill="var(--cigarette-red)" fontFamily="var(--font-sans)" fontSize="11" letterSpacing="0">RED</text>
        <path d="M70 246 H167" stroke="var(--pebble-light)" strokeWidth="1" />
      </g>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${i * 30} ${i * 33}) rotate(-22 225 219)`}>
          <rect x="183" y="195" width="94" height="12" rx="2" fill="var(--tulip)" />
          <rect x="183" y="195" width="28" height="12" rx="2" fill="var(--apricot)" />
          <path d="M190 195 V207 M198 195 V207 M205 195 V207" stroke="var(--peach)" strokeWidth="1" />
          <rect x="271" y="195" width="6" height="12" rx="2" fill="var(--pebble)" />
          <path className="cigarette-ember" d="M277 197 V205" stroke="var(--cigarette-ember)" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}

export function Lantern({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 30 90" className={className} style={style} aria-hidden>
      <rect x="13.5" y="30" width="3" height="60" fill="var(--plum)" />
      <circle cx="15" cy="20" r="16" fill="var(--glow)" opacity=".35" className="anim-glow" />
      <path d="M7 12 h16 l-2 18 h-12z" fill="var(--glow)" stroke="var(--plum)" strokeWidth="1.5" />
      <path d="M5 12 h20 l-4 -6 h-12z" fill="var(--plum)" />
    </svg>
  );
}

export function Candle({ className = "" }: { className?: string }) {
  return (
    <div className={`relative flex flex-col items-center ${className}`} aria-hidden>
      <div className="absolute -top-8 h-16 w-16 rounded-full bg-glow/40 blur-xl anim-glow" />
      <div className="anim-flicker relative h-5 w-2.5 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-glow shadow-[var(--shadow-glow)]">
        <span className="absolute inset-x-[30%] bottom-0 h-2/3 rounded-full bg-cream" />
      </div>
      <div className="h-10 w-4 rounded-sm bg-cream shadow-sm" />
    </div>
  );
}

export function Vase({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 60" className={`anim-sway ${className}`} aria-hidden>
      <path d="M20 34 Q16 20 10 10 M20 34 Q22 18 22 6 M20 34 Q26 20 32 12" stroke="var(--leaf)" strokeWidth="1.6" fill="none" />
      <circle cx="10" cy="10" r="5" fill="var(--rose)" />
      <circle cx="22" cy="6" r="5" fill="var(--peach)" />
      <circle cx="32" cy="12" r="4.5" fill="var(--lavender)" />
      <path d="M13 34 h14 l-2 22 q-5 3 -10 0z" fill="var(--periwinkle)" opacity=".85" />
    </svg>
  );
}
