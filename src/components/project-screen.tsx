import Image from "next/image";
import type { ProjectImage } from "@/content/projects";

type ScreenProps = {
  image: ProjectImage;
  alt: string;
  sizes: string;
  // Titolo della barra della finestra (solo per gli screenshot orizzontali)
  title?: string;
  className?: string;
};

export const isLandscape = (image: ProjectImage) => image.width > image.height;

// Screenshot di un progetto: le schermate verticali vanno in una cornice da telefono,
// quelle orizzontali (giochi per PC) in una finestra come quella del terminale.
export function ProjectScreen({ image, alt, sizes, title, className = "" }: ScreenProps) {
  const picture = (
    <Image
      src={image.src}
      alt={alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      className="h-auto w-full"
    />
  );

  if (!isLandscape(image)) {
    return (
      <div
        className={`overflow-hidden rounded-[1.4rem] border-4 border-device bg-black shadow-2xl shadow-black/50 ${className}`}
      >
        {picture}
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-xl border border-line bg-terminal shadow-2xl shadow-black/50 ${className}`}
    >
      <div aria-hidden className="flex items-center gap-2 border-b border-line bg-surface px-3 py-2">
        <span className="size-2.5 rounded-full bg-dot-red" />
        <span className="size-2.5 rounded-full bg-dot-yellow" />
        <span className="size-2.5 rounded-full bg-dot-green" />
        {title && <span className="ml-1.5 min-w-0 truncate font-mono text-xs text-muted">{title}</span>}
      </div>
      {picture}
    </div>
  );
}
