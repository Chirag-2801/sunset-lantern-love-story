import { useEffect, useRef, useState, type ReactNode } from "react";
import { Heart, RotateCcw } from "lucide-react";
import { LETTER_PARAGRAPHS, SALUTATION, SIGN_OFF } from "@/content";
import { Clouds, Grain, Petals, Sparkles, Stars } from "./Ambient";
import { Bouquet, Candle, Lantern, Restaurant, Vase } from "./Illustrations";

const TOTAL = 5;

function PrimaryButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-plum px-7 py-3 font-semibold text-cream shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-plum/90 hover:shadow-[var(--shadow-glow)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-cream active:scale-[.97]"
    >
      {children}
    </button>
  );
}

function SceneText({ title, children, delay = 0 }: { title: ReactNode; children?: ReactNode; delay?: number }) {
  return (
    <div className="anim-rise glass mx-auto w-full max-w-md rounded-3xl px-6 py-6 text-center sm:px-8" style={{ animationDelay: `${delay}s` }}>
      <h2 className="font-display text-3xl leading-tight font-semibold text-plum sm:text-4xl">{title}</h2>
      {children && <div className="mt-3 text-base leading-relaxed text-foreground/90">{children}</div>}
    </div>
  );
}

function Shell({ bg, children, decor }: { bg: string; children: ReactNode; decor?: ReactNode }) {
  return (
    <div className="relative min-h-dvh w-full overflow-hidden" style={{ background: bg }}>
      {decor}
      <Grain />
      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center justify-center gap-6 px-5 pt-16 pb-10">
        {children}
      </div>
    </div>
  );
}

function Welcome({ next }: { next: () => void }) {
  return (
    <Shell
      bg="var(--sky-sunset)"
      decor={
        <>
          <Stars count={36} maxTop={35} />
          <div aria-hidden className="anim-glow absolute top-[58%] left-1/2 h-44 w-44 -translate-x-1/2 rounded-full sm:h-56 sm:w-56" style={{ background: "radial-gradient(circle, var(--cream) 0%, var(--glow) 45%, transparent 72%)" }} />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3" style={{ background: "linear-gradient(180deg, transparent, color-mix(in oklab, var(--coral) 45%, transparent))" }} />
          <Clouds />
          <Sparkles />
        </>
      }
    >
      <p className="anim-rise font-script text-2xl text-cream drop-shadow">a little sunset date</p>
      <div className="anim-rise glass w-full max-w-md rounded-3xl px-6 py-8 text-center sm:px-9" style={{ animationDelay: ".2s" }}>
        <h1 className="font-display text-4xl leading-[1.1] font-semibold text-plum sm:text-5xl">
          Once upon a time… a princess was invited on a little date ✨
        </h1>
        <p className="mt-4 leading-relaxed text-foreground/90">
          Tonight, the world is a little softer, the sky is a little prettier, and everything is planned just for you.
        </p>
      </div>
      <div className="anim-rise" style={{ animationDelay: ".5s" }}>
        <PrimaryButton onClick={next}>Enter, my princess ♡</PrimaryButton>
      </div>
    </Shell>
  );
}

function Flowers({ next }: { next: () => void }) {
  return (
    <Shell
      bg="var(--sky-sunset)"
      decor={
        <>
          <Clouds seed={9} count={3} />
          {/* garden hedge + street */}
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[22%] rounded-t-[50%] bg-[oklch(0.6_0.06_160)] opacity-70" />
          <div aria-hidden className="absolute -inset-x-10 bottom-0 h-[14%] rounded-t-[60%] bg-[oklch(0.52_0.06_165)] opacity-80" />
          <div aria-hidden className="absolute bottom-[10%] left-[6%] flex gap-3 sm:left-[12%]">
            {["var(--rose)", "var(--cream)", "var(--peach)", "var(--lavender)"].map((c, i) => (
              <span key={i} className="anim-sway block h-3 w-3 rounded-full" style={{ background: c, animationDelay: `${i * 0.4}s` }} />
            ))}
          </div>
          <Petals />
        </>
      }
    >
      <div className="anim-rise relative">
        <div aria-hidden className="absolute inset-6 rounded-full bg-glow/60 blur-3xl" />
        <Bouquet className="anim-sway relative h-56 w-auto drop-shadow-xl sm:h-64" />
      </div>
      <SceneText title="First things first… these flowers are for you 🌷" delay={0.3}>
        I wish I could give you a thousand, but these are a little reminder that you deserve to feel special.
      </SceneText>
      <div className="anim-rise" style={{ animationDelay: ".6s" }}>
        <PrimaryButton onClick={next}>Take my hand, let’s go →</PrimaryButton>
      </div>
    </Shell>
  );
}

function Walk({ next }: { next: () => void }) {
  return (
    <Shell
      bg="var(--sky-dusk)"
      decor={
        <>
          <Stars count={45} seed={21} maxTop={45} />
          <Clouds seed={14} count={3} />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[38%]" style={{ background: "linear-gradient(180deg, oklch(0.55 0.06 320 / .0), oklch(0.45 0.06 320 / .7))" }} />
          {/* path */}
          <div aria-hidden className="absolute bottom-0 left-1/2 h-[34%] w-[140%] -translate-x-1/2 bg-apricot/50" style={{ clipPath: "polygon(47% 0, 53% 0, 75% 100%, 25% 100%)" }} />
          <Restaurant className="absolute bottom-[30%] left-1/2 w-32 -translate-x-1/2 sm:w-40" />
          <Lantern className="absolute bottom-[4%] left-[6%] h-36 sm:left-[18%]" />
          <Lantern className="absolute bottom-[4%] right-[6%] h-36 sm:right-[18%]" />
          <Lantern className="absolute bottom-[20%] left-[26%] h-20 opacity-90 sm:left-[34%]" />
          <Lantern className="absolute bottom-[20%] right-[26%] h-20 opacity-90 sm:right-[34%]" />
          <Sparkles count={10} seed={4} />
        </>
      }
    >
      <div className="flex w-full flex-1 flex-col items-center justify-start gap-6 pt-4">
        <SceneText title="A little walk, a little sunset, and my favourite person beside me." />
        <div className="anim-rise" style={{ animationDelay: ".4s" }}>
          <PrimaryButton onClick={next}>Let’s go inside ♡</PrimaryButton>
        </div>
      </div>
      <div className="h-[30vh]" aria-hidden />
    </Shell>
  );
}

function RestaurantScene({ next }: { next: () => void }) {
  const [state, setState] = useState<"closed" | "opening" | "open">("closed");
  const letterRef = useRef<HTMLDivElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    if (state === "open") letterRef.current?.focus();
  }, [state]);

  const open = () => {
    setState("opening");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = setTimeout(() => setState("open"), reduced ? 0 : 800);
  };
  const close = () => {
    setState("closed");
    requestAnimationFrame(() => openBtnRef.current?.focus());
  };

  return (
    <Shell
      bg="var(--room)"
      decor={
        <>
          {/* window with sunset */}
          <div aria-hidden className="absolute top-[6%] left-1/2 h-[30%] w-[78%] max-w-md -translate-x-1/2 overflow-hidden rounded-t-full border-[6px] border-[oklch(0.3_0.05_320)]" style={{ background: "var(--sky-sunset)" }}>
            <Stars count={12} seed={33} maxTop={40} />
            <div className="absolute bottom-[-20%] left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-glow blur-sm" />
            <div className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-[oklch(0.3_0.05_320)]" />
          </div>
          {/* warm ambient light */}
          <div aria-hidden className="absolute bottom-[18%] left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-glow/25 blur-3xl" />
          {/* table */}
          <div aria-hidden className="absolute inset-x-[-10%] bottom-0 h-[24%] rounded-t-[50%] bg-cream/90 shadow-[0_-10px_40px_-10px_var(--glow)]" />
          <div aria-hidden className="absolute bottom-[16%] left-[8%] sm:left-[22%]"><Candle /></div>
          <div aria-hidden className="absolute bottom-[16%] right-[8%] sm:right-[22%]"><Candle /></div>
          <Vase className="absolute bottom-[17%] left-1/2 h-16 -translate-x-1/2" />
        </>
      }
    >
      <div className="flex w-full flex-col items-center gap-5 pt-[22vh]">
        {state !== "open" && (
          <>
            <SceneText title="I saved something for you…" />
            <button
              ref={openBtnRef}
              type="button"
              onClick={open}
              disabled={state === "opening"}
              aria-label="Open your letter"
              className={`anim-rise group relative h-36 w-56 [perspective:800px] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-cream rounded-md ${state === "opening" ? "envelope-open" : ""}`}
              style={{ animationDelay: ".3s" }}
            >
              <span className="absolute inset-0 rounded-md bg-peach shadow-[var(--shadow-soft)]" />
              <span className="absolute inset-0 rounded-md bg-apricot" style={{ clipPath: "polygon(0 100%, 50% 45%, 100% 100%)" }} />
              <span className="absolute inset-0 rounded-md bg-[oklch(0.86_0.06_45)]" style={{ clipPath: "polygon(0 0, 50% 55%, 0 100%)" }} />
              <span className="absolute inset-0 rounded-md bg-[oklch(0.86_0.06_45)]" style={{ clipPath: "polygon(100% 0, 50% 55%, 100% 100%)" }} />
              <span className="envelope-flap absolute inset-x-0 top-0 h-[60%] bg-coral" style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
              <span className={`absolute top-[46%] left-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-plum text-cream shadow transition-opacity duration-300 ${state === "opening" ? "opacity-0" : ""}`}>
                <Heart className="h-4 w-4 fill-current" />
              </span>
            </button>
            <PrimaryButton onClick={open}>{state === "opening" ? "Opening…" : "Open your letter"}</PrimaryButton>
          </>
        )}

        {state === "open" && (
          <>
            <article
              ref={letterRef}
              tabIndex={-1}
              aria-label="Your letter"
              className="anim-letter relative max-h-[60dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-cream px-7 py-8 text-plum shadow-[var(--shadow-soft)] outline-hidden ring-1 ring-peach"
              style={{ backgroundImage: "repeating-linear-gradient(180deg, transparent 0 31px, color-mix(in oklab, var(--rose) 25%, transparent) 31px 32px)" }}
            >
              <span aria-hidden className="absolute top-4 right-5 text-coral">♡</span>
              <p className="font-script text-3xl">{SALUTATION}</p>
              <div className="mt-4 space-y-4 font-display text-xl leading-8">
                {LETTER_PARAGRAPHS.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <p className="mt-6 text-right font-script text-2xl">{SIGN_OFF}</p>
            </article>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={close}
                className="glass min-h-12 rounded-full px-6 py-3 font-semibold text-plum transition hover:bg-cream focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-cream"
              >
                Close letter
              </button>
              <PrimaryButton onClick={next}>One last thing →</PrimaryButton>
            </div>
          </>
        )}
      </div>
    </Shell>
  );
}

function Ending({ replay }: { replay: () => void }) {
  return (
    <Shell
      bg="var(--sky-night)"
      decor={
        <>
          <Stars count={70} seed={42} maxTop={75} />
          <div aria-hidden className="anim-glow absolute top-[12%] right-[14%] h-16 w-16 rounded-full bg-cream shadow-[0_0_50px_14px_color-mix(in_oklab,var(--cream)_45%,transparent)]">
            <span className="absolute top-[-6%] left-[28%] h-full w-full rounded-full" style={{ background: "oklch(0.3 0.065 285)" }} />
          </div>
          <Clouds seed={77} count={3} />
          <Sparkles count={18} seed={8} />
        </>
      }
    >
      <Heart aria-hidden className="anim-rise h-10 w-10 fill-rose text-rose drop-shadow" />
      <SceneText title="And that’s the end of our little date…" delay={0.2}>
        <p className="font-display text-2xl leading-snug text-plum">
          but I hope you know, I’d choose you in every version of this story. ♡
        </p>
      </SceneText>
      <div className="anim-rise" style={{ animationDelay: ".6s" }}>
        <PrimaryButton onClick={replay}>
          <RotateCcw className="h-4 w-4" /> Replay our little date
        </PrimaryButton>
      </div>
    </Shell>
  );
}

export function SunsetDate() {
  const [scene, setScene] = useState(0);
  const mainRef = useRef<HTMLElement>(null);

  const go = (n: number) => {
    setScene(n);
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() => mainRef.current?.focus());
  };
  const next = () => go(Math.min(scene + 1, TOTAL - 1));

  return (
    <main ref={mainRef} tabIndex={-1} className="relative outline-hidden">
      <div
        className="pointer-events-none fixed top-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-cream/40 px-3 py-2 backdrop-blur-md"
        role="progressbar"
        aria-label="Story progress"
        aria-valuemin={1}
        aria-valuemax={TOTAL}
        aria-valuenow={scene + 1}
        aria-valuetext={`Chapter ${scene + 1} of ${TOTAL}`}
      >
        {Array.from({ length: TOTAL }, (_, i) => (
          <span
            key={i}
            className={`h-2 rounded-full transition-all duration-500 ${i === scene ? "w-6 bg-plum" : i < scene ? "w-2 bg-plum/70" : "w-2 bg-cream"}`}
          />
        ))}
      </div>

      <div key={scene} className="anim-scene">
        {scene === 0 && <Welcome next={next} />}
        {scene === 1 && <Flowers next={next} />}
        {scene === 2 && <Walk next={next} />}
        {scene === 3 && <RestaurantScene next={next} />}
        {scene === 4 && <Ending replay={() => go(0)} />}
      </div>
    </main>
  );
}
