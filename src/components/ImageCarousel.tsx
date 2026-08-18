import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type Slide = {
  src: string;
  title: string;
  region: string;
  blurb: string;
};

export function ImageCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + slides.length) % slides.length),
    [slides.length],
  );

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => go(1), 5200);
    return () => window.clearInterval(id);
  }, [go, paused]);

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-border shadow-[var(--shadow-lift)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative aspect-[16/11] w-full overflow-hidden sm:aspect-[21/9]">
        <div
          className="flex h-full w-full transition-transform duration-[900ms] ease-[var(--ease-silk)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div key={slide.title} className="relative h-full w-full shrink-0">
              <img
                src={slide.src}
                alt={slide.title}
                loading={i === 0 ? "eager" : "lazy"}
                width={1920}
                height={1080}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,oklch(0.25_0.05_250/0.62)_0%,oklch(0.25_0.05_250/0.25)_45%,transparent_75%)]" />
              <div className="absolute inset-y-0 left-0 flex max-w-2xl flex-col justify-center p-7 sm:p-14">
                <p className="text-[0.7rem] font-bold uppercase tracking-[0.28em] text-primary-foreground/80">
                  {slide.region}
                </p>
                <h3 className="mt-3 text-3xl leading-[1.05] text-primary-foreground sm:text-6xl">
                  {slide.title}
                </h3>
                <p className="mt-4 max-w-md text-sm text-primary-foreground/85 sm:text-base">
                  {slide.blurb}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-border bg-card/80 p-3 transition-colors hover:bg-card sm:left-6"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-border bg-card/80 p-3 transition-colors hover:bg-card sm:right-6"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            aria-label={`Go to ${slide.title}`}
            onClick={() => setIndex(i)}
            className="h-1.5 rounded-full transition-all duration-500"
            style={{
              width: i === index ? "2.25rem" : "0.9rem",
              background:
                i === index ? "var(--gold)" : "color-mix(in oklab, white 65%, transparent)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
