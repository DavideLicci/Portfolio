import { notFound } from "next/navigation";
import { About } from "@/components/about";
import { Certifications } from "@/components/certifications";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Journey } from "@/components/journey";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { TechMarquee } from "@/components/tech-marquee";
import { technologies } from "@/content/profile";
import { certifications } from "@/content/certifications";
import { projects } from "@/content/projects";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  // Numerazione in ordine di pagina; le sezioni facoltative vuote (nascoste) non lasciano buchi.
  let count = 0;
  const next = () => String(++count).padStart(2, "0");
  const projectsIndex = projects.length > 0 ? next() : "";
  const aboutIndex = next();
  const skillsIndex = next();
  const journeyIndex = next();
  const certificationsIndex = certifications.length > 0 ? next() : "";
  const contactIndex = next();

  // Ordine "Portfolio Grid" (skill UI/UX Pro Max): prima i lavori, poi chi sono, poi i contatti.
  return (
    <>
      <Hero lang={lang} dict={dict.hero} />
      <TechMarquee items={technologies.map((tech) => tech.name)} dict={dict.marquee} />
      <Projects index={projectsIndex} lang={lang} dict={dict.projects} />
      <About index={aboutIndex} role={dict.hero.role} dict={dict.about} />
      <Skills index={skillsIndex} dict={dict.skills} />
      <Journey index={journeyIndex} dict={dict.journey} />
      <Certifications index={certificationsIndex} lang={lang} dict={dict.certifications} />
      <Contact index={contactIndex} lang={lang} dict={dict.contact} />
    </>
  );
}
