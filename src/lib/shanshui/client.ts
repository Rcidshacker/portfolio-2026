import { WorldCore, type Baked } from "./core";
import type { Band, EntityMeta, Quality } from "./world";

/** Same surface whether the work runs in a Web Worker or (fallback) on the main thread. */
export interface WorldClient {
  meta: Promise<EntityMeta[]>;
  bake(band: Band, seg: number, scale: number): Promise<Baked>;
  svgs(ids: string[]): Promise<Record<string, string>>;
  dispose(): void;
}

type Job =
  | { t: "bake"; band: Band; seg: number; scale: number }
  | { t: "svgs"; ids: string[] };

export function createWorld(seed: number, quality: Quality): WorldClient {
  if (typeof Worker === "undefined" || typeof OffscreenCanvas === "undefined") return mainThread(seed, quality);

  const worker = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
  let n = 0;
  const pending = new Map<number, { job: Job; res: (v: unknown) => void }>();
  let onReady: (m: EntityMeta[] | Promise<EntityMeta[]>) => void = () => {};
  const meta = new Promise<EntityMeta[]>((r) => (onReady = r));
  worker.onmessage = (e: MessageEvent) => {
    const d = e.data;
    if (d.t === "ready") return onReady(d.meta);
    pending.get(d.id)?.res(d.t === "baked" ? d.bmp : d.svgs);
    pending.delete(d.id);
  };

  // A worker that fails to load or throws would leave its jobs waiting forever: move them to the main thread.
  let backup: WorldClient | null = null;
  const runHere = (w: WorldClient, job: Job): Promise<unknown> =>
    job.t === "bake" ? w.bake(job.band, job.seg, job.scale) : w.svgs(job.ids);
  worker.onerror = () => {
    if (backup) return;
    worker.terminate();
    const b = (backup = mainThread(seed, quality));
    onReady(b.meta);
    pending.forEach(({ job, res }) => res(runHere(b, job)));
    pending.clear();
  };

  const send = (job: Job) =>
    backup
      ? runHere(backup, job)
      : new Promise<unknown>((res) => {
          const id = n++;
          pending.set(id, { job, res });
          worker.postMessage({ ...job, id });
        });
  worker.postMessage({ t: "init", seed, quality });
  return {
    meta,
    bake: (band, seg, scale) => send({ t: "bake", band, seg, scale }) as Promise<Baked>,
    svgs: (ids) => send({ t: "svgs", ids }) as Promise<Record<string, string>>,
    dispose: () => worker.terminate(),
  };
}

function mainThread(seed: number, quality: Quality): WorldClient {
  // Yield a frame between jobs so a slow bake doesn't freeze input.
  const tick = () => new Promise<void>((r) => setTimeout(r, 0));
  const core = new Promise<WorldCore>((r) => tick().then(() => r(new WorldCore(seed, quality))));
  return {
    meta: core.then((c) => c.meta()),
    bake: async (band, seg, scale) => (await tick(), (await core).bake(band, seg, scale)),
    svgs: async (ids) => (await core).svgs(ids),
    dispose: () => {},
  };
}
