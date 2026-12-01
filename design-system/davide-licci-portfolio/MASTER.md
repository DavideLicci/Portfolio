# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/davide-licci-portfolio/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file. If not, follow the rules below.
>
> Generato con la skill UI/UX Pro Max (`--design-system`, 2026-11-29) e poi **corretto a mano** con le scelte
> verificate nel sito: le parti generiche dell'output (componenti per tema chiaro, pattern "FAQ") sono state
> sostituite. La fonte di verità dei valori è `src/app/globals.css` (token `@theme`).

---

**Project:** Davide Licci Portfolio
**Positioning:** Software developer · simulazione e XR (studente UNIVPM, Ingegneria per videogiochi e realtà virtuale)
**Category (skill):** Portfolio/Personal + Developer Tool
**Design Dials:** Variance 4/10 (Balanced) | Motion 5/10 (Standard) | Density 4/10 (Standard)

---

## Global Rules

### Color Palette (tema scuro, unico)

| Ruolo | Token Tailwind | Hex | Contrasto misurato |
|-------|----------------|-----|--------------------|
| Sfondo | `bg` | `#0b0f17` | — |
| Card | `surface` | `#121826` | — |
| Card chiara | `surface-2` | `#182132` | — |
| Testo | `fg` | `#e6edf3` | 16.2:1 su sfondo |
| Testo secondario | `muted` | `#94a3b8` | 7.5:1 su sfondo, 6.9:1 su card |
| Accento / CTA | `accent` | `#22c55e` | 8.4:1 su sfondo |
| Testo sul pulsante verde | `accent-ink` | `#04130a` | 8.4:1 sul verde |
| Errore | `danger` | `#f87171` | 6.4:1 su card |
| Bordo decorativo | `line` | `#232d42` | decorativo |
| Bordo campi (UI) | `line-strong` | `#56688a` | 3.4:1 (min 3:1) |
| Placeholder | `muted/80` | ≈ `#798598` | 5.1:1 |
| Sintassi (parole chiave) | `syntax-keyword` | `#c792ea` | 7.4:1 su card |
| Terminale | `terminal` | `#070a10` | — |
| Cornice telefono | `device` | `#20283a` | — |

La skill conferma la direzione: Dark Mode + accento verde "code dark + run green". Niente tema chiaro di default
(anti-pattern per questo prodotto). Nei componenti si usano **solo i token**, mai colori esadecimali sparsi
(eccezione: il CV, che è un foglio bianco da stampa con la sua palette).

### Typography

- **Titoli, etichette, UI:** JetBrains Mono (via `next/font`)
- **Testo:** Geist (via `next/font`)
- **Proposta della skill, in attesa di decisione:** IBM Plex Sans per il testo (abbinamento "code, developer, technical")
- Corpo ≥ 16 px su mobile, interlinea 1.5–1.75; titoli `text-wrap: balance`, paragrafi `text-wrap: pretty`
- Il JetBrains Mono di Google Fonts non ha i caratteri dei riquadri (╔═║): per l'output del terminale si usano i monospace di sistema

### Spacing

Scala Tailwind (multipli di 4 px). Sezioni `py-20 sm:py-28`, contenuto `max-w-5xl` con margini `px-4 sm:px-6`.

---

## Component Specs (come sono nel sito)

- **Pulsanti** (`src/components/buttons.ts`): altezza min 44 px, `font-mono`, transizioni 150 ms, `active:scale-[0.97]`; primario verde con `accent-ink`, secondario con bordo `line-strong`
- **Card** cliccabili: bordo `line`, hover `border-accent/60`, link esteso su tutta la card; card **non** cliccabili: nessun effetto hover di "sollevamento"
- **Campi**: bordo `line-strong`, focus `border-accent` + anello `accent/40`, testo 16 px, asterisco sui campi obbligatori, errori sotto il campo con `aria-describedby`
- **Focus**: anello `accent` 2 px, offset 3 px; `scroll-padding-top: 5rem` perché l'header fisso (64 px) non copra mai l'elemento a fuoco
- **Screenshot dei progetti** (`src/components/project-screen.tsx`): verticali in cornice da telefono (`device`), orizzontali in una finestra con barra a pallini come il terminale; il formato si deduce da `width`/`height` in `projects.ts`
- **Contenuti che scorrono di lato** (terminale, foglio del CV): `tabIndex=0` + nome accessibile; anteprime decorative `aria-hidden` + `inert`

---

## Style Guidelines

**Style:** Dark Mode (OLED) + Minimalism, con tocchi da terminale (prompt `$`, cursore, riquadri).
**Key Effects:** glow verde leggero, griglia che segue il mouse, card con bordo luminoso vicino al cursore. Tutto
rispetta `prefers-reduced-motion`.

### Page Pattern (verificato con `--domain landing` / `--domain product`)

**Portfolio Grid** (`portfolio-grid`), "Storytelling-Driven" per prodotti Portfolio/Personal:

- Ordine consigliato: **Hero (nome/ruolo) → Progetti → Chi sono → Contatti**
- "Visuals first": i lavori con immagini vengono prima della biografia
- CTA: sulla card del progetto + contatti in fondo
- **Applicato il 2026-11-29:** Hero → nastro tecnologie → Progetti → Chi sono → Competenze → Percorso → Certificazioni → Contatti (menu nello stesso ordine)

---

## Motion

Livello "Standard" (motion 5): comparsa allo scroll 300–450 ms, nessuna animazione che blocchi l'interazione.
Massimo 1–2 elementi in movimento continuo per vista; tutto si ferma con `prefers-reduced-motion`.
Il nastro delle tecnologie si ferma con hover, focus o il pulsante pausa.

---

## Anti-Patterns (Do NOT Use)

- ❌ Tema chiaro di default
- ❌ Emoji come icone (usare Lucide; il logo GitHub è l'asset ufficiale)
- ❌ Colori esadecimali nei componenti invece dei token
- ❌ Effetti hover "cliccabili" su elementi che non lo sono
- ❌ Larghezze in `rem` senza limite su elementi grandi (con testo al 200% escono dallo schermo): usare `min(…, vw)`
- ❌ Testo lungo in righe flex senza `min-w-0` / `overflow-wrap`
- ❌ Contrasto testo sotto 4.5:1 (anche placeholder e note piccole)

---

## Pre-Delivery Checklist (verificata il 2026-11-29)

- [x] Contrasto misurato di tutte le coppie testo/sfondo (script) ≥ 4.5:1
- [x] Navigazione completa da tastiera, ordine uguale a quello visivo, focus mai coperto dall'header
- [x] Bersagli touch ≥ 44 px su mobile
- [x] Nessuno scroll orizzontale a 375 px, 820 px, 1280 px, in orizzontale (812×375) e con testo al 200%
- [x] `prefers-reduced-motion` rispettato
- [x] Immagini con `next/image`, foto dell'hero precaricata, anteprima Open Graph, sitemap e robots
- [x] Sezione Progetti subito dopo l'hero
- [ ] Decidere: font del testo (Geist o IBM Plex Sans)
