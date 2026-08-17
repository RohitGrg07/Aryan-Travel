import { useRef, useState } from "react";
import { Play, Volume2, VolumeX } from "lucide-react";

export type Glimpse = {
  url: string;
  poster: string;
  title: string;
  caption: string;
};

function GlimpseCard({ glimpse }: { glimpse: Glimpse }) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  return (
    <figure className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-border lift">
      <video
        ref={ref}
        src={glimpse.url}
        poster={glimpse.poster}
        muted={muted}
        loop
        playsInline
        preload="none"
        className="h-full w-full object-cover"
        onMouseEnter={() => {
          void ref.current?.play();
          setPlaying(true);
        }}
        onMouseLeave={() => {
          ref.current?.pause();
          setPlaying(false);
        }}
        onClick={toggle}
      />
      <div className="pointer-events-none absolute inset-0 veil opacity-90 transition-opacity duration-500 group-hover:opacity-60" />

      {!playing && (
        <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary/90 text-primary-foreground">
          <Play className="h-5 w-5 translate-x-[1px]" fill="currentColor" />
        </span>
      )}

      <button
        type="button"
        aria-label={muted ? "Unmute clip" : "Mute clip"}
        onClick={() => {
          setMuted((m) => !m);
          if (ref.current) ref.current.muted = !muted;
        }}
        className="absolute right-3 top-3 rounded-full border border-border bg-background/60 p-2 backdrop-blur transition-colors hover:bg-background/85"
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>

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
