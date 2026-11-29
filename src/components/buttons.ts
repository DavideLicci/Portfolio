const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-mono text-sm font-medium transition-[color,background-color,border-color,scale] duration-150 active:scale-[0.97]";

export const primaryButton = `${base} bg-accent text-accent-ink hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60`;

export const secondaryButton = `${base} border border-line-strong text-fg hover:border-accent hover:text-accent`;
