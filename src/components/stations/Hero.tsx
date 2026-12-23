"use client";
import { personalInfo } from "@/lib/data";
import { focusOfHash } from "@/lib/camera";
import { stationById } from "@/lib/stations";
import { journey } from "@/lib/journey";
import Icon from "../Icon";
import { At } from "./At";

const i = (n: number) => ({ ["--i" as string]: n });

export default function Hero() {
  const [first, last] = personalInfo.name.split(" ");
  return (
    <At x={stationById("hero").x} y="clamp(76px, 12svh, 150px)" focus="hero" w="min(780px, 90vw)" className="hero">
      <p className="eyebrow reveal" style={i(0)}>
        <i className="dot" /> {personalInfo.role} · Open to roles
      </p>
      <p className="kana mono reveal" style={i(1)} aria-hidden>ルーチット・ダス</p>
      <h1 className="hero-name">
        <span className="mask"><span className="rise" style={i(2)}>{first} </span></span>
        <span className="mask accent"><span className="rise" style={i(3)}>{last}.</span></span>
      </h1>
      <p className="tagline reveal" style={i(4)}>{personalInfo.tagline}</p>
      <p className="proof reveal" style={i(5)}>{personalInfo.proof}</p>
      <ul className="seals reveal" style={i(6)}>
        {personalInfo.highlights.map((h) => <li key={h} className="seal">{h}</li>)}
      </ul>
      <div className="hero-actions reveal" style={i(7)}>
        {/* a real link: clicked before the page is interactive, the hash still opens the right stop */}
        <a className="begin" href="#projects" onClick={(e) => (e.preventDefault(), journey.goTo(focusOfHash("#projects")))}>
          See the projects <Icon name="arrowRight" size={16} />
        </a>
        <ul className="hero-links mono">
          <li><a href={personalInfo.resume} target="_blank"><Icon name="file" size={16} /> Résumé</a></li>
          <li><a href={`mailto:${personalInfo.email}`}><Icon name="mail" size={16} /> Email</a></li>
          <li><a href={personalInfo.github} target="_blank" rel="noopener noreferrer"><Icon name="github" size={16} /> GitHub</a></li>
          <li><a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={16} /> LinkedIn</a></li>
        </ul>
      </div>
    </At>
  );
}
