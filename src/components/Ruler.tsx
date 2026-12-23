"use client";
import { useEffect, useRef } from "react";
import { FOCUSES, isVisibleFocus, nextVisible } from "@/lib/camera";
import { frame, journey, onFrame, useJourney } from "@/lib/journey";
import { projects } from "@/lib/data";
import { STATIONS } from "@/lib/stations";
import Icon from "./Icon";

/** Bottom scale: a tick per stop, a red dot for the camera, and arrows for one step back or forward. */
export default function Ruler() {
  const camera = useJourney((s) => s.camera);
  const focus = useJourney((s) => s.focus);
  const filter = useJourney((s) => s.filter);
  const dot = useRef<HTMLSpanElement>(null);
  const ticks = camera ? FOCUSES.map((f, i) => ({ f, i, at: camera.progressOf(i) * 100 })) : [];

  useEffect(() => onFrame(() => dot.current && (dot.current.style.left = `${frame.progress * 100}%`)), []);

  const name = (g: (typeof FOCUSES)[number]) =>
    g.project !== undefined ? projects[g.project].title : STATIONS.find((s) => s.id === g.station)!.label;
  const arrow = (dir: 1 | -1) => (
    <button
      className={`ruler-step ${dir > 0 ? "next" : "prev"}`}
      onClick={() => journey.step(dir)}
      disabled={nextVisible(focus, dir, filter) < 0}
      aria-label={dir > 0 ? "Next stop" : "Previous stop"}
    >
      <Icon name="arrowRight" size={16} />
    </button>
  );
  return (
    <div className="ruler" role="group" aria-label="Journey progress">
      {arrow(-1)}
      {arrow(1)}
      <p className="mono ruler-label" aria-live="polite">{name(FOCUSES[focus])}</p>
      <div className="ruler-track">
        {ticks.filter(({ i }) => isVisibleFocus(i, filter)).map(({ f, i, at }) => (
          <button
            key={f.id}
            className={`tick${f.project === undefined ? " major" : ""}${i === focus ? " on" : ""}`}
            style={{ left: `${at}%` }}
            onClick={() => journey.goTo(i)}
            aria-label={`Go to ${name(f)}`}
            aria-current={i === focus ? "step" : undefined}
          />
        ))}
        <span ref={dot} className="ruler-dot" aria-hidden />
      </div>
    </div>
  );
}
