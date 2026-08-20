import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

export type Glimpse = {
  url?: string;
  poster: string;
  title: string;
  caption: string;
};

function GlimpseCard({ glimpse }: { glimpse: Glimpse }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const frameRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.35),
      { threshold: [0, 0.35, 0.6] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !glimpse.url) return;
    if (inView) {
      el.muted = true;
      const play = el.play();
      if (play) void play.catch(() => undefined);
    } else {
      el.pause();
    }
  }, [inView, glimpse.url]);

  const showVideo = Boolean(glimpse.url) && videoReady;

  return (
    <figure
      ref={frameRef}
      className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border lift"
    >
      <img
        src={glimpse.poster}
        alt=""
        aria-hidden
        className={`absolute inset-0 h-full w-full object-cover ${inView ? "glimpse-motion" : ""}`}
      />

      {glimpse.url ? (
        <video
          ref={videoRef}
          src={glimpse.url}
          poster={glimpse.poster}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            showVideo ? "opacity-100" : "opacity-0"
          }`}
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
        />
      ) : null}

      <div className="pointer-events-none absolute inset-0 veil opacity-70 transition-opacity duration-500 group-hover:opacity-35" />

      {!inView && (
        <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary/90 text-primary-foreground">
          <Play className="h-5 w-5 translate-x-[1px]" fill="currentColor" />
        </span>
      )}

      <figcaption className="absolute inset-x-0 bottom-0 p-5">
        <p className="eyebrow">{glimpse.caption}</p>
        <h3 className="mt-1 text-2xl">{glimpse.title}</h3>
      </figcaption>
    </figure>
  );
}

export function VideoGlimpses({ glimpses }: { glimpses: Glimpse[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {glimpses.map((g) => (
        <GlimpseCard key={g.title} glimpse={g} />
      ))}
    </div>
  );
}
