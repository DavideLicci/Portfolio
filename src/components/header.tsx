"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type HeaderProps = {
  lang: Locale;
  dict: Dictionary["nav"];
  showProjects: boolean;
  showCertifications: boolean;
};

export function Header({ lang, dict, showProjects, showCertifications }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const otherLang: Locale = lang === "it" ? "en" : "it";
  // Cambiando lingua resta sulla stessa pagina (es. /it/projects/x → /en/projects/x).
  const pathname = usePathname();
  const switchHref = pathname.replace(/^\/(it|en)(?=\/|$)/, `/${otherLang}`);

  // Percorsi completi, così i link funzionano anche fuori dalla home (es. dalla pagina 404).
  const home = `/${lang}`;
  const links = [
    // Stesso ordine delle sezioni nella home.
    ...(showProjects ? [{ id: "projects", label: dict.projects }] : []),
    { id: "about", label: dict.about },
    { id: "skills", label: dict.skills },
    { id: "journey", label: dict.journey },
    ...(showCertifications ? [{ id: "certifications", label: dict.certifications }] : []),
    { id: "contact", label: dict.contact },
  ];
  const sectionIds = links.map((link) => link.id).join(",");

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  // Nella home evidenzia la sezione che attraversa il centro dello schermo.
  useEffect(() => {
    if (pathname !== home) return;
    const sections = sectionIds
      .split(",")
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const section of sections) observer.observe(section);
    const clearAtTop = () => {
      if (window.scrollY < 200) setActiveId(null);
    };
    window.addEventListener("scroll", clearAtTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", clearAtTop);
    };
  }, [home, pathname, sectionIds]);

  // Fuori dalla home nessuna voce è "attiva".
  const currentId = pathname === home ? activeId : null;
  const linkState = (id: string) =>
    currentId === id
      ? { "aria-current": "location" as const, className: "text-accent" }
      : { className: "text-muted" };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href={`${home}#top`}
          className="min-w-0 truncate rounded-md font-mono text-sm whitespace-nowrap text-fg transition-colors hover:text-accent"
        >
          <span className="text-accent">~/</span>davide-licci
        </a>

        {/* Menu completo solo da 1024 px: sotto non ci sta e si usa quello a tendina. */}
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const state = linkState(link.id);
            return (
              <li key={link.id}>
                <a
                  href={`${home}#${link.id}`}
                  aria-current={state["aria-current"]}
                  className={`relative rounded-md px-3 py-2 font-mono text-sm whitespace-nowrap transition-colors hover:text-accent ${state.className}`}
                >
                  {link.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-3 -bottom-0.5 h-px bg-accent transition-transform duration-300 ${
                      currentId === link.id ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={switchHref.startsWith(`/${otherLang}`) ? switchHref : `/${otherLang}`}
            hrefLang={otherLang}
            className="grid min-h-11 min-w-11 place-items-center rounded-lg border border-line-strong px-3 font-mono text-xs text-fg transition-colors hover:border-accent hover:text-accent"
          >
            {dict.switchShort}
            <span className="sr-only"> — {dict.switchLabel}</span>
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-lg text-fg transition-colors hover:text-accent lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.closeMenu : dict.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-bg lg:hidden">
        <ul className="mx-auto flex max-w-5xl flex-col px-4 py-2">
          {links.map((link) => {
            const state = linkState(link.id);
            return (
              <li key={link.id}>
                <a
                  href={`${home}#${link.id}`}
                  aria-current={state["aria-current"]}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-2 py-3 font-mono text-base transition-colors hover:text-accent ${state.className}`}
                >
                  {currentId === link.id && <span aria-hidden>▹</span>}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
