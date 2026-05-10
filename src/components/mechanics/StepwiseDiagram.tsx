"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { diagramRegistry } from "./diagrams/registry";

type Props = {
  slug: string;
  captions: string[];
};

const FRAME_MS = 1800;

export function StepwiseDiagram({ slug, captions }: Props) {
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const intervalRef = useRef<number | null>(null);
  const lastIndex = captions.length - 1;
  const Diagram = diagramRegistry[slug];

  useEffect(() => {
    if (!playing) {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }
    intervalRef.current = window.setInterval(() => {
      setFrame((f) => {
        if (f >= lastIndex) {
          setPlaying(false);
          return f;
        }
        return f + 1;
      });
    }, FRAME_MS);
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [playing, lastIndex]);

  const handlePlayPause = () => {
    if (frame >= lastIndex) {
      setFrame(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  };

  if (!Diagram) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-rose-900">
        Missing diagram for &ldquo;{slug}&rdquo;.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-stone-200 bg-white/80 p-4 shadow-sm backdrop-blur-sm md:p-6">
      <div className="overflow-hidden rounded-xl border border-stone-100 bg-stone-50">
        <Diagram frameIndex={frame} />
      </div>

      {/* Caption + step counter */}
      <div className="mt-4 flex items-start gap-3">
        <span className="mt-0.5 shrink-0 rounded-md bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-medium text-amber-700">
          Step {frame + 1} / {captions.length}
        </span>
        <p
          className="text-sm leading-relaxed text-stone-700"
          aria-live="polite"
        >
          {captions[frame]}
        </p>
      </div>

      {/* Controls */}
      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous step"
            onClick={() => {
              setPlaying(false);
              setFrame((f) => Math.max(0, f - 1));
            }}
            disabled={frame === 0}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="default"
            size="icon"
            aria-label={
              playing
                ? "Pause"
                : frame >= lastIndex
                  ? "Replay from start"
                  : "Play"
            }
            className="bg-amber-600 text-white hover:bg-amber-700"
            onClick={handlePlayPause}
          >
            {playing ? (
              <Pause className="h-4 w-4" />
            ) : frame >= lastIndex ? (
              <RotateCcw className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4" />
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next step"
            onClick={() => {
              setPlaying(false);
              setFrame((f) => Math.min(lastIndex, f + 1));
            }}
            disabled={frame === lastIndex}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        {/* Frame dots */}
        <div className="flex items-center gap-1.5">
          {captions.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Jump to step ${i + 1}`}
              onClick={() => {
                setPlaying(false);
                setFrame(i);
              }}
              className={cn(
                "h-2 w-2 rounded-full transition-all",
                i === frame
                  ? "w-6 bg-amber-600"
                  : i < frame
                    ? "bg-amber-300"
                    : "bg-stone-300 hover:bg-stone-400",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
