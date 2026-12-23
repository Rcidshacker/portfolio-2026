"use client";
import type { CSSProperties, ReactNode } from "react";
import { FOCUSES } from "@/lib/camera";
import { useJourney } from "@/lib/journey";

/** Pin content to a world x (centred). `y` is any CSS length. Off-screen stops are inert, so Tab goes to the open project instead. */
export function At({ x, y, focus, w, className = "", style, children }: {
  x: number;
  y: string;
  focus: string;
  w?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const here = useJourney((s) => FOCUSES[s.focus].id === focus);
  return (
    <div data-focus={focus} inert={!here} className={`at ${className}`} style={{ left: `calc(var(--u) * ${x})`, top: y, ["--w" as string]: w, ...style }}>
      {children}
    </div>
  );
}

export const useStationId = () => useJourney((s) => FOCUSES[s.focus].station);
