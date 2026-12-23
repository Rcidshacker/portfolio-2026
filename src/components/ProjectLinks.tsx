import type { Project } from "@/lib/data";
import Icon from "./Icon";

/** Live demo and source links; shared with the plain page (/read). */
export default function ProjectLinks({ project: p }: { project: Project }) {
  return (
    <p className="exts mono">
      {p.live && (
        <a className="ext main" href={p.live.url} target="_blank" rel="noopener noreferrer">
          {p.live.label} <Icon name="arrowUpRight" size={14} />
        </a>
      )}
      {p.github ? (
        <a className="ext" href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`}>
          <Icon name="github" size={15} /> View on GitHub <Icon name="arrowUpRight" size={14} />
        </a>
      ) : (
        <span className="ext private">Private repository</span>
      )}
    </p>
  );
}
