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
      <div className="relative aspect-[16/10] w-full sm:aspect-[16/8]">
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === index ? 1 : 0 }}
            aria-hidden={i !== index}
          >
            <img
              src={slide.src}
              alt={slide.title}
              loading={i === 0 ? "eager" : "lazy"}
              width={1400}
              height={1000}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 veil" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
              <p className="eyebrow">{slide.region}</p>
              <h3 className="mt-2 text-3xl sm:text-5xl">{slide.title}</h3>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
                {slide.blurb}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/50 p-3 backdrop-blur transition-colors hover:bg-background/80 sm:left-6"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-border bg-background/50 p-3 backdrop-blur transition-colors hover:bg-background/80 sm:right-6"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute right-4 top-4 flex gap-2 sm:right-8 sm:top-8">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            aria-label={`Go to ${slide.title}`}
            onClick={() => setIndex(i)}
            className="h-1.5 rounded-full transition-all duration-500"
            style={{
              width: i === index ? "2.25rem" : "0.9rem",
              background: i === index ? "var(--gold)" : "var(--border)",
            }}
          />
        ))}
      </div>
    </div>
  );
}
