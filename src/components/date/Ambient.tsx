// Deterministic pseudo-random so server and browser render the same decorations.
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function Stars({ count = 40, seed = 7, maxTop = 60 }: { count?: number; seed?: number; maxTop?: number }) {
  const r = seeded(seed);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {Array.from({ length: count }, (_, i) => {
        const size = 1.5 + r() * 2.5;
        return (
          <span
            key={i}
            className="anim-twinkle absolute rounded-full bg-cream"
            style={{
              left: `${r() * 100}%`,
              top: `${r() * maxTop}%`,
              width: size,
              height: size,
              animationDelay: `${r() * 4}s`,
              animationDuration: `${2.5 + r() * 3}s`,
              boxShadow: "0 0 6px 1px var(--cream)",
            }}
          />
        );
      })}
    </div>
  );
}

export function Clouds({ seed = 3, count = 4 }: { seed?: number; count?: number }) {
  const r = seeded(seed);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => {
        const w = 140 + r() * 180;
        return (
          <div
            key={i}
            className="anim-drift absolute"
            style={{ top: `${8 + r() * 45}%`, left: 0, animationDuration: `${70 + r() * 60}s`, animationDelay: `-${r() * 90}s` }}
          >
            <div className="relative opacity-60" style={{ width: w, height: w * 0.32 }}>
              <span className="absolute inset-x-0 bottom-0 h-1/2 rounded-full bg-cream/70 blur-md" />
              <span className="absolute left-[18%] bottom-[20%] h-3/4 w-2/5 rounded-full bg-cream/60 blur-md" />
              <span className="absolute left-[45%] bottom-[25%] h-full w-1/3 rounded-full bg-cream/50 blur-md" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Sparkles({ count = 14, seed = 11 }: { count?: number; seed?: number }) {
  const r = seeded(seed);
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="anim-float-up absolute bottom-0 text-glow"
          style={{
            left: `${r() * 100}%`,
            fontSize: 8 + r() * 10,
            animationDuration: `${10 + r() * 12}s`,
            animationDelay: `-${r() * 20}s`,
            textShadow: "0 0 8px var(--glow)",
          }}
        >
          {i % 3 === 0 ? "♡" : "✦"}
        </span>
      ))}
    </div>
  );
}

export function Petals({ count = 16, seed = 5 }: { count?: number; seed?: number }) {
  const r = seeded(seed);
  const colors = ["var(--rose)", "var(--peach)", "var(--coral)", "var(--cream)"];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="anim-petal absolute top-0"
          style={{
            left: `${r() * 90 - 5}%`,
            width: 10 + r() * 8,
            height: 7 + r() * 5,
            background: colors[i % colors.length],
            borderRadius: "80% 0 80% 0",
            animationDuration: `${9 + r() * 9}s`,
            animationDelay: `-${r() * 18}s`,
            opacity: 0.9,
          }}
        />
      ))}
    </div>
  );
}

export function Grain() {
  return <div aria-hidden className="grain pointer-events-none absolute inset-0" />;
}
