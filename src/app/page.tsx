import Link from "next/link";
import { SITE_URL, education, personalInfo } from "@/lib/data";
import Stage from "@/components/Stage";
import Stations from "@/components/Stations";
import Navbar from "@/components/Navbar";
import Ruler from "@/components/Ruler";
import FilterBar from "@/components/FilterBar";
import InkTrail from "@/components/InkTrail";
import Petals from "@/components/Petals";
import Panels from "@/components/Panels";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  jobTitle: personalInfo.role,
  url: SITE_URL,
  email: `mailto:${personalInfo.email}`,
  address: personalInfo.location,
  alumniOf: education.school,
  sameAs: [personalInfo.github, personalInfo.linkedin, personalInfo.devto],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Link href="/read" className="skip">Read this site as plain text</Link>
      <noscript>
        <p className="noscript">
          The painted scroll needs JavaScript. <a href="/read">Read everything as plain text</a>
        </p>
      </noscript>
      <Navbar />
      <main>
        <Stage>
          <Stations />
        </Stage>
      </main>
      <Panels />
      <FilterBar />
      <Ruler />
      <Petals />
      <InkTrail />
    </>
  );
}
