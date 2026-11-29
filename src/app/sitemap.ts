import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { locales } from "@/i18n/config";

// Elenco delle pagine per i motori di ricerca, con le versioni in entrambe le lingue.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/cv", ...projects.map((project) => `/projects/${project.slug}`)];

  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${profile.site}/${lang}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${profile.site}/${l}${path}`])),
      },
    })),
  );
}
