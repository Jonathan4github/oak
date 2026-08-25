"use client";

import { Play, Pause } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Click-to-play video. Nothing is downloaded until the parent presses play
 * (preload="none"), which keeps the homepage light on Nigerian mobile data.
 */
export function VideoPlayer({
  src,
  poster,
  title,
  caption,
  className,
  aspect = "aspect-square",
}: {
  src: string;
  poster: string;
  title: string;
  caption?: string;
  className?: string;
  aspect?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  function toggle() {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  }

  return (
    <figure className={cn("group relative", className)}>
      <div className={cn("relative overflow-hidden rounded-4xl bg-oak-950 shadow-lift", aspect)}>
        <video
          ref={ref}
          src={src}
          poster={poster}
          preload="none"
          playsInline
          controls={playing}
          onEnded={() => setPlaying(false)}
          onPause={() => setPlaying(false)}
          onPlay={() => setPlaying(true)}
          className="h-full w-full object-cover"
        />
        {!playing && (
          <button
            type="button"
            onClick={toggle}
            aria-label={`Play video: ${title}`}
            className="absolute inset-0 grid place-items-center bg-oak-950/25 transition-colors hover:bg-oak-950/10"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-white/95 text-oak-800 shadow-lift transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-110">
              {playing ? <Pause className="h-6 w-6" /> : <Play className="ml-0.5 h-6 w-6 fill-current" />}
            </span>
          </button>
        )}
      </div>
      {caption && (
        <figcaption className="mt-4">
          <p className="font-display text-lg font-semibold text-oak-950">{title}</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">{caption}</p>
        </figcaption>
      )}
    </figure>
  );
}
