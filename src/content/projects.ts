import type { Locale } from "@/i18n/config";
import { oltreIlTempoSession } from "./sessions/oltre-il-tempo";

// La sezione Progetti compare da sola quando questa lista non è vuota,
// e ogni progetto ha la sua pagina in /[lang]/projects/[slug].

type Localized<T = string> = Record<Locale, T>;

export type SessionLine = {
  // "input" = comando digitato, "output" = testo del gioco, "art" = ASCII art
  kind: "input" | "output" | "art";
  text: string;
};

export type ProjectImage = {
  src: string;
  alt: Localized;
  width: number;
  height: number;
  // Titolo della finestra intorno agli screenshot orizzontali (di base: <slug>.exe)
  window?: string;
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  summary: Localized;
  // Versione breve per il CV, con il mio ruolo (deve stare tutto in una pagina A4)
  cvSummary: Localized;
  context: Localized;
  grade?: string;
  team: Localized;
  description: Localized<string[]>;
  role: Localized;
  highlights: Localized<string[]>;
  stats: { value: number; label: Localized }[];
  tech: string[];
  session?: SessionLine[];
  // Screenshot (in public/): quelli verticali in una cornice da telefono,
  // quelli orizzontali in una finestra
  images?: ProjectImage[];
  repo?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: "called-it",
    title: "Called It!",
    year: "2026",
    summary: {
      it: "App per fare previsioni tra amici in gruppi privati, con monete virtuali senza valore: si punta sulla risposta giusta e il gruppo verifica com'è andata.",
      en: "An app for making predictions among friends in private groups, with valueless virtual coins: you bet on the right answer and the group checks how it went.",
    },
    cvSummary: {
      it: "App Flutter e Supabase per fare previsioni tra amici in gruppi privati, con monete virtuali senza valore. Beta su Android e web.",
      en: "A Flutter and Supabase app for making predictions among friends in private groups, with valueless virtual coins. Beta on Android and web.",
    },
    context: { it: "Progetto personale", en: "Personal project" },
    team: { it: "Da solo · app completa", en: "Solo · complete app" },
    description: {
      it: [
        "Called It! è un'app mobile, pensata prima di tutto per Android, per fare previsioni tra amici in gruppi privati. Chi crea una previsione inventa da 2 a 10 risposte e il server aggiunge sempre «Nessuna di queste». Ognuno punta quante CallCoins vuole, monete virtuali senza valore, su una sola risposta.",
        "Dopo l'evento il gruppo verifica l'esito e il server divide il montepremi in proporzione alle puntate. Ci sono classifiche, badge, bonus giornaliero, notifiche e accesso con Google; la beta gira sia su Android sia nel browser.",
      ],
      en: [
        "Called It! is a mobile app, designed for Android first, for making predictions among friends in private groups. Whoever creates a prediction writes 2 to 10 answers and the server always adds “None of these”. Everyone bets as many CallCoins as they like, valueless virtual coins, on a single answer.",
        "After the event the group checks the outcome and the server splits the prize pool in proportion to the bets. There are leaderboards, badges, a daily bonus, notifications and Google sign-in; the beta runs both on Android and in the browser.",
      ],
    },
    role: {
      it: "L'ho progettata e sviluppata da solo: app Flutter, database e logica lato server con Supabase, test e pubblicazione della beta.",
      en: "I designed and built it on my own: the Flutter app, the database and server-side logic with Supabase, the tests and the beta release.",
    },
    highlights: {
      it: [
        "Backend Supabase su PostgreSQL, con sicurezza a livello di riga (RLS) su tutte le tabelle e funzioni transazionali per puntate, pagamenti ed esiti.",
        "L'app non scrive mai saldi o puntate: ogni operazione importante è una chiamata al server idempotente, così un doppio tocco non crea una doppia puntata.",
        "Ogni previsione segue una macchina a stati (aperta, chiusa, in verifica, conclusa o annullata), con una finestra per contestare l'esito.",
        "Aggiornamenti in tempo reale, archivio privato per avatar e prove, attività programmate sul database con pg_cron.",
        "App Flutter organizzata in 11 aree, con Riverpod, animazioni curate e rispetto della riduzione del movimento.",
        "38 test sul database, 31 test Flutter (anche su schermi da 360 e 430 dp) e un collaudo completo sul cloud.",
      ],
      en: [
        "Supabase backend on PostgreSQL, with row-level security (RLS) on every table and transactional functions for bets, payouts and outcomes.",
        "The app never writes balances or bets: every important action is an idempotent server call, so a double tap never places a double bet.",
        "Each prediction follows a state machine (open, locked, under review, settled or void), with a window to dispute the outcome.",
        "Real-time updates, private storage for avatars and proofs, and scheduled database jobs with pg_cron.",
        "A Flutter app split into 11 areas, with Riverpod, polished animations and support for reduced motion.",
        "38 database tests, 31 Flutter tests (including 360 and 430 dp screens) and a full end-to-end check on the cloud.",
      ],
    },
    stats: [
      { value: 11, label: { it: "aree dell'app", en: "app areas" } },
      { value: 38, label: { it: "test del database", en: "database tests" } },
      { value: 31, label: { it: "test Flutter", en: "Flutter tests" } },
      { value: 2, label: { it: "piattaforme: Android e web", en: "platforms: Android and web" } },
    ],
    tech: ["Flutter", "Dart", "Supabase", "PostgreSQL", "Riverpod"],
    images: [
      { src: "/projects/called-it/home.png", alt: { it: "Home con le previsioni del gruppo", en: "Home screen with the group's predictions" }, width: 860, height: 1864 },
      { src: "/projects/called-it/puntata.png", alt: { it: "Dettaglio di una previsione con la puntata", en: "Prediction detail while placing a bet" }, width: 860, height: 1864 },
      { src: "/projects/called-it/crea.png", alt: { it: "Creazione di una nuova previsione", en: "Creating a new prediction" }, width: 860, height: 1864 },
      { src: "/projects/called-it/classifica.png", alt: { it: "Classifica del gruppo con il podio", en: "Group leaderboard with the podium" }, width: 860, height: 1864 },
    ],
    demo: "https://davidelicci.github.io/called-it-beta/",
  },
  {
    slug: "daddalo",
    title: "Daddalo",
    year: "2026",
    summary: {
      it: "Il mio laboratorio di stampa 3D e il software che ho scritto per gestirlo: un'app desktop per ordini, coda di stampa e conti, con un server MCP che lascia lavorare anche un assistente AI sugli stessi dati.",
      en: "My 3D printing workshop and the software I wrote to run it: a desktop app for orders, the print queue and accounts, with an MCP server that lets an AI assistant work on the same data.",
    },
    cvSummary: {
      it: "Gestionale desktop (Electron, React, SQLite) con server MCP per il mio laboratorio di stampa 3D, più sito Next.js e render dei prodotti con script Blender.",
      en: "A desktop management app (Electron, React, SQLite) with an MCP server for my 3D printing workshop, plus a Next.js site and product renders scripted in Blender.",
    },
    context: { it: "Progetto personale · in corso", en: "Personal project · in progress" },
    team: { it: "Da solo", en: "Solo" },
    description: {
      it: [
        "Daddalo è il mio laboratorio di oggetti stampati in 3D su misura: portachiavi con il nome, targhette, decorazioni, piccoli gadget e pezzi su richiesta. Per gestirlo ho scritto il software che mi serviva, invece di usare fogli di calcolo.",
        "Il cuore è un gestionale desktop: tiene clienti, ordini, coda di stampa, bobine di filamento e conti, e calcola il prezzo di un pezzo dai dati dello slicer. Accanto c'è un server MCP che usa lo stesso database, così un assistente AI come Claude può leggere e aggiornare gli ordini mentre l'app mostra le modifiche dal vivo. Completano il progetto il sito con il configuratore e una pipeline in Blender che genera modelli e render dei prodotti.",
      ],
      en: [
        "Daddalo is my workshop for custom 3D-printed objects: name keychains, signs, decorations, small gadgets and one-off parts. To run it I wrote the software I needed instead of using spreadsheets.",
        "At its core is a desktop management app: it keeps customers, orders, the print queue, filament spools and accounts, and works out the price of a part from the slicer's data. Next to it sits an MCP server on the same database, so an AI assistant like Claude can read and update orders while the app shows the changes live. The project is rounded out by the website with its configurator and a Blender pipeline that generates product models and renders.",
      ],
    },
    role: {
      it: "È un progetto mio dall'inizio alla fine: il laboratorio, il gestionale, il server MCP, il sito e gli script Blender. Il progetto è in corso e il negozio non è ancora aperto.",
      en: "It's my project end to end: the workshop, the management app, the MCP server, the website and the Blender scripts. The project is ongoing and the shop isn't open yet.",
    },
    highlights: {
      it: [
        "App desktop Electron con interfaccia React e Tailwind; il database SQLite è raggiungibile solo attraverso un ponte sicuro, con un elenco delle funzioni consentite.",
        "Un solo modulo di logica condiviso dall'app e dal server MCP: 33 strumenti per ordini, clienti, coda di stampa, filamenti e conti.",
        "Ogni modifica finisce in un registro con l'autore (io o l'assistente AI); le cancellazioni vanno nel cestino e i backup si fanno da soli ogni giorno.",
        "Gli ordini seguono gli stati da «nuovo» a «consegnato», ogni pezzo ha il suo stato di stampa e le bobine avvisano quando stanno finendo.",
        "Sito Next.js bilingue con un configuratore a tre passi e un carrello di richieste, senza pagamenti online.",
        "Script Python per Blender: generano gli STL dei portachiavi da un elenco di nomi e renderizzano 35 modelli in uno studio virtuale, con le righe dei layer di stampa.",
      ],
      en: [
        "An Electron desktop app with a React and Tailwind interface; the SQLite database is only reachable through a secure bridge with an allowlist of functions.",
        "A single logic module shared by the app and the MCP server: 33 tools for orders, customers, the print queue, filament and accounts.",
        "Every change lands in a log with its author (me or the AI assistant); deletions go to a bin and backups run on their own every day.",
        "Orders move through states from “new” to “delivered”, each part has its own print status and spools warn you when they run low.",
        "A bilingual Next.js website with a three-step configurator and a request cart, with no online payments.",
        "Python scripts for Blender: they generate keychain STLs from a list of names and render 35 models in a virtual studio, complete with print layer lines.",
      ],
    },
    stats: [
      { value: 33, label: { it: "strumenti MCP", en: "MCP tools" } },
      { value: 11, label: { it: "sezioni del gestionale", en: "app sections" } },
      { value: 7, label: { it: "tabelle SQLite", en: "SQLite tables" } },
      { value: 35, label: { it: "modelli 3D generati via script", en: "scripted 3D models" } },
    ],
    tech: ["Electron", "React", "SQLite", "MCP", "Next.js", "Blender", "Python"],
    images: [
      {
        src: "/projects/daddalo/gestionale-panoramica.png",
        alt: { it: "Panoramica del gestionale: richieste, coda di stampa, scadenze e filamenti in esaurimento (dati di prova)", en: "Management app overview: requests, print queue, deadlines and spools running low (sample data)" },
        width: 2000,
        height: 1208,
        window: "Daddalo · Gestionale",
      },
      {
        src: "/projects/daddalo/gestionale-coda.png",
        alt: { it: "Coda di stampa con il pezzo sul piatto e quelli in attesa (dati di prova)", en: "Print queue with the part on the bed and the ones waiting (sample data)" },
        width: 2000,
        height: 1208,
        window: "Daddalo · Gestionale",
      },
      {
        src: "/projects/daddalo/gestionale-ordine.png",
        alt: { it: "Dettaglio di un ordine con oggetti, stato di stampa e conto (dati di prova)", en: "Order detail with items, print status and totals (sample data)" },
        width: 2000,
        height: 1208,
        window: "Daddalo · Gestionale",
      },
      {
        src: "/projects/daddalo/gestionale-registro.png",
        alt: { it: "Registro delle modifiche fatte da me e dall'assistente AI (dati di prova)", en: "Log of the changes made by me and by the AI assistant (sample data)" },
        width: 2000,
        height: 1208,
        window: "Daddalo · Gestionale",
      },
      {
        src: "/projects/daddalo/sito.jpg",
        alt: { it: "Home del sito di Daddalo", en: "Daddalo's website home page" },
        width: 2000,
        height: 1250,
        window: "daddalo-sito.vercel.app",
      },
      {
        src: "/projects/daddalo/render.jpg",
        alt: { it: "Alcuni dei modelli generati e renderizzati con gli script Blender", en: "Some of the models generated and rendered with the Blender scripts" },
        width: 2000,
        height: 1000,
        window: "render_prodotti.py · Blender",
      },
    ],
  },
  {
    slug: "reefguard",
    title: "ReefGuard",
    year: "2026",
    summary: {
      it: "Tower defense cooperativo sottomarino per uno o due giocatori, che si gioca su una plancia arcade collegata ad Arduino: creature marine contro ondate di predatori.",
      en: "An underwater co-op tower defense for one or two players, played on an arcade board wired to an Arduino: sea creatures against waves of predators.",
    },
    cvSummary: {
      it: "Tower defense cooperativo in Unity, giocato su una plancia arcade con Arduino. Ho sviluppato il menù animato e la musica del gioco.",
      en: "A co-op tower defense in Unity, played on an Arduino arcade board. I built the animated menu and the game's music.",
    },
    context: {
      it: "Esame di User Experience Design e Grafica 2D · UNIVPM",
      en: "User Experience Design and 2D Graphics exam · UNIVPM",
    },
    grade: "28/30",
    team: {
      it: "Progetto di gruppo · 4 persone",
      en: "Team project · 4 people",
    },
    description: {
      it: [
        "ReefGuard è un videogioco 2D in pixel art fatto con Unity. Il giocatore difende la barriera corallina schierando creature marine su una griglia di 5 corsie per 9 colonne: il cavalluccio accumula energia, il riccio blocca e brucia i nemici, il polpo li rallenta con l'inchiostro. Dall'altra parte arrivano predatori sempre più forti e Totem che cadono dall'alto.",
        "Prima di ogni ondata si sceglie una fra tre carte potenziamento, con cinque livelli di rarità. Si gioca con joystick e pulsanti di una plancia costruita con Arduino, e un secondo giocatore può entrare o uscire dalla partita in qualsiasi momento premendo un solo tasto.",
      ],
      en: [
        "ReefGuard is a 2D pixel-art game made with Unity. The player defends the coral reef by placing sea creatures on a grid of 5 lanes by 9 columns: the seahorse gathers energy, the sea urchin blocks and burns enemies, the octopus slows them down with ink. On the other side come ever stronger predators and Totems that drop from above.",
        "Before each wave you pick one of three power-up cards, with five rarity levels. You play with the joysticks and buttons of a board built with an Arduino, and a second player can join or leave at any time with a single button.",
      ],
    },
    role: {
      it: "Ho sviluppato il menù iniziale con tutte le sue animazioni e la musica del gioco, sia nel menù sia in partita.",
      en: "I built the main menu with all its animations, and the game's music, both in the menu and during play.",
    },
    highlights: {
      it: [
        "Menù animato via codice: raggi di luce, alghe che ondeggiano, fondali in parallasse, banchi di pesci, particelle e bolle in pixel art, con un'intro che si può saltare.",
        "Transizione a bolle tra le schermate: 420 bolle coprono lo schermo mentre la scena successiva si carica in background.",
        "Menù navigabile solo con joystick e pulsanti della plancia (o con la tastiera), con una risposta visiva e un suono a ogni scelta.",
        "Impostazioni di musica, effetti e schermo intero, salvate tra una partita e l'altra.",
        "Gestore della musica con quattro brani (titolo, scelta delle carte, ondata, game over) e dissolvenza incrociata fra due sorgenti audio; ogni brano riprende da dove si era fermato.",
        "Sessioni di prova in aula con giocatori veri per bilanciare truppe, nemici e potenziamenti e correggere i bug.",
      ],
      en: [
        "A menu animated in code: light rays, swaying kelp, parallax seabeds, schools of fish, particles and pixel-art bubbles, with a skippable intro.",
        "A bubble transition between screens: 420 bubbles cover the screen while the next scene loads in the background.",
        "A menu you can drive with just the board's joystick and buttons (or the keyboard), with visual feedback and a sound for every choice.",
        "Music, sound effects and fullscreen settings, saved between sessions.",
        "A music manager with four tracks (title, card choice, wave, game over) and a crossfade between two audio sources; each track resumes where it left off.",
        "Playtests in class with real players to balance troops, enemies and power-ups and to fix bugs.",
      ],
    },
    stats: [
      { value: 10, label: { it: "truppe da schierare", en: "troops to deploy" } },
      { value: 45, label: { it: "caselle nella griglia", en: "grid tiles" } },
      { value: 3, label: { it: "carte per ondata", en: "cards per wave" } },
      { value: 2, label: { it: "giocatori in cooperativa", en: "co-op players" } },
    ],
    tech: ["Unity", "C#", "Arduino", "Pixel art"],
    images: [
      {
        src: "/projects/reefguard/menu.png",
        alt: { it: "Menù principale di ReefGuard, con il logo e le bolle sul fondale", en: "ReefGuard's main menu, with the logo and bubbles over the seabed" },
        width: 1342,
        height: 754,
      },
    ],
  },
  {
    slug: "oltre-il-tempo",
    title: "Oltre il tempo",
    year: "2026",
    summary: {
      it: "Avventura testuale investigativa per terminale, ambientata nell'Italia del 1943: un detective insegue un assassino che sembra arrivare dal futuro.",
      en: "A detective text adventure for the terminal, set in 1943 Italy: a detective chases a killer who seems to come from the future.",
    },
    cvSummary: {
      it: "Avventura testuale in C# ambientata nell'Italia del 1943. Ho curato il motore di gioco, il parser dei comandi e le condizioni che sbloccano la storia.",
      en: "A C# text adventure set in 1943 Italy. I worked on the game engine, the command parser and the conditions that unlock the story.",
    },
    context: {
      it: "Esame di Programmazione a oggetti · UNIVPM",
      en: "Object-Oriented Programming exam · UNIVPM",
    },
    grade: "28/30",
    team: {
      it: "Progetto di gruppo · 5 persone",
      en: "Team project · 5 people",
    },
    description: {
      it: [
        "Oltre il tempo è un'avventura testuale in C# che si gioca dal terminale. Il detective Scarponi viene chiamato a indagare su una serie di omicidi nell'Italia del 1943: dal porto di Genova al Teatro Lirico di Milano, da un treno diretto a Roma fino a un museo della capitale. Indizio dopo indizio, i casi portano a un'ipotesi impossibile: l'assassino arriva dal futuro.",
        "Il giocatore esplora le stanze con comandi testuali (Look, Move, Pick, Talk, Use…), raccoglie oggetti, parla con i personaggi e sblocca nuove zone man mano che l'indagine va avanti.",
      ],
      en: [
        "Oltre il tempo (“Beyond time”) is a C# text adventure played in the terminal. Detective Scarponi is called to investigate a series of murders in 1943 Italy: from the port of Genoa to Milan's Teatro Lirico, from a train bound for Rome to a museum in the capital. Clue after clue, the cases lead to an impossible theory: the killer comes from the future.",
        "Players explore rooms with text commands (Look, Move, Pick, Talk, Use…), pick up items, talk to characters and unlock new areas as the investigation moves forward.",
      ],
    },
    role: {
      it: "Mi sono occupato del motore di gioco, del parser dei comandi e della valutazione delle condizioni che sbloccano dialoghi, stanze e livelli.",
      en: "I worked on the game engine, the command parser and the evaluation of the conditions that unlock dialogues, rooms and levels.",
    },
    highlights: {
      it: [
        "Architettura data-driven: livelli, stanze, oggetti, personaggi e dialoghi sono definiti in file JSON, separati dal codice.",
        "Ogni livello è una mappa a griglia di stanze collegate da uscite, alcune bloccate finché non si soddisfa una condizione.",
        "Sistema di flag e condizioni che fa avanzare la storia: risposte nei dialoghi, porte che si aprono, fine dei livelli.",
        "Ereditarietà e polimorfismo per i tipi di oggetto, come quello che teletrasporta il giocatore in una stanza casuale.",
        "Salvataggio e caricamento della partita su file JSON.",
        "Interfaccia a riquadri disegnata con i caratteri del terminale, testi colorati e ASCII art per gli oggetti.",
      ],
      en: [
        "Data-driven architecture: levels, rooms, items, characters and dialogues live in JSON files, separate from the code.",
        "Each level is a grid map of rooms linked by exits, some locked until a condition is met.",
        "A flag and condition system drives the story: dialogue answers, doors that open, the end of each level.",
        "Inheritance and polymorphism for item types, such as one that teleports the player to a random room.",
        "Saving and loading the game to JSON files.",
        "A boxed interface drawn with terminal characters, coloured text and ASCII art for items.",
      ],
    },
    stats: [
      { value: 6, label: { it: "livelli", en: "levels" } },
      { value: 39, label: { it: "stanze", en: "rooms" } },
      { value: 40, label: { it: "oggetti", en: "items" } },
      { value: 98, label: { it: "dialoghi", en: "dialogues" } },
    ],
    tech: ["C#", ".NET", "JSON", "OOP"],
    session: oltreIlTempoSession,
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
