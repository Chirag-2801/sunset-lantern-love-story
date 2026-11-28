import type { CSSProperties } from "react";

export function Bouquet({ className = "" }: { className?: string }) {
  const flower = (cx: number, cy: number, c: string, r = 14) => (
    <g key={`${cx}-${cy}`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={cx} cy={cy - r * 0.55} rx={r * 0.48} ry={r * 0.62} fill={c} transform={`rotate(${a} ${cx} ${cy})`} opacity=".95" />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.3} fill="var(--apricot)" />
    </g>
  );
  const tulip = (x: number, y: number, c: string) => (
    <g key={`t${x}`}>
      <path d={`M${x - 9} ${y} q0 -20 9 -24 q9 4 9 24 q-9 7 -18 0z`} fill={c} />
      <path d={`M${x} ${y - 24} l-4 10 l4 -3 l4 3z`} fill="var(--cream)" opacity=".35" />
    </g>
  );
  return (
    <svg viewBox="0 0 200 240" className={className} role="img" aria-label="A hand-tied bouquet of pink and peach flowers">
      <g stroke="oklch(0.55 0.07 150)" strokeWidth="2.5" fill="none" strokeLinecap="round">
        {[60, 78, 92, 100, 108, 122, 140].map((x, i) => (
          <path key={i} d={`M${x} ${80 + (i % 3) * 8} Q${100 + (x - 100) * 0.3} 150 100 210`} />
        ))}
      </g>
      <g fill="oklch(0.62 0.07 150)">
        <ellipse cx="62" cy="112" rx="18" ry="7" transform="rotate(-35 62 112)" />
        <ellipse cx="140" cy="110" rx="18" ry="7" transform="rotate(35 140 110)" />
        <ellipse cx="80" cy="130" rx="14" ry="5" transform="rotate(-50 80 130)" />
        <ellipse cx="122" cy="132" rx="14" ry="5" transform="rotate(50 122 132)" />
      </g>
      {tulip(70, 82, "var(--coral)")}
      {tulip(132, 80, "var(--rose)")}
      {flower(100, 70, "var(--rose)", 18)}
      {flower(76, 96, "var(--peach)")}
      {flower(124, 96, "var(--lavender)")}
      {flower(88, 58, "var(--cream)", 11)}
      {flower(114, 54, "var(--peach)", 12)}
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

export function Restaurant({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 140" className={className} role="img" aria-label="A small restaurant glowing warmly in the distance">
      <defs>
        <radialGradient id="rglow" cx=".5" cy=".6" r=".6">
          <stop offset="0" stopColor="var(--glow)" stopOpacity=".9" />
          <stop offset="1" stopColor="var(--glow)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="100" cy="95" rx="100" ry="50" fill="url(#rglow)" className="anim-glow" />
      <rect x="45" y="55" width="110" height="70" rx="4" fill="var(--plum)" />
      <path d="M38 58 L100 22 L162 58Z" fill="oklch(0.4 0.06 330)" />
      <path d="M50 66 h100 v8 h-100z" fill="var(--coral)" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={i} d={`M${50 + i * 14.3} 74 q7 8 14.3 0`} fill={i % 2 ? "var(--cream)" : "var(--coral)"} />
      ))}
      <rect x="58" y="86" width="26" height="22" rx="10" fill="var(--glow)" />
      <rect x="116" y="86" width="26" height="22" rx="10" fill="var(--glow)" />
      <rect x="89" y="88" width="22" height="37" rx="11" fill="var(--apricot)" />
      <circle cx="106" cy="108" r="1.5" fill="var(--plum)" />
      <text x="100" y="50" textAnchor="middle" fontFamily="var(--font-script)" fontSize="11" fill="var(--glow)">for two</text>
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
      <path d="M20 34 Q16 20 10 10 M20 34 Q22 18 22 6 M20 34 Q26 20 32 12" stroke="oklch(0.55 0.07 150)" strokeWidth="1.6" fill="none" />
      <circle cx="10" cy="10" r="5" fill="var(--rose)" />
      <circle cx="22" cy="6" r="5" fill="var(--peach)" />
      <circle cx="32" cy="12" r="4.5" fill="var(--lavender)" />
      <path d="M13 34 h14 l-2 22 q-5 3 -10 0z" fill="var(--periwinkle)" opacity=".85" />
    </svg>
  );
}
