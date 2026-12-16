export type Project = {
  /** Used in the URL, e.g. /#ink-physics. Keep it unique. */
  slug: string;
  title: string;
  /** One punchy line under the title. */
  tagline: string;
  description: string;
  /** The concept this project is an excuse to learn. */
  concept: string;
  stack: string[];
  /** Full GitHub URL. Leave out if the repo is private. */
  repo?: string;
  /** Any YouTube link (watch, youtu.be, shorts, embed) or a bare video ID. */
  youtube?: string;
  /** Shows a "Sample" sticker. Leave it out on real projects. */
  sample?: boolean;
};

// Add a project by adding an object here. Order here is order on the page,
// and team colors are handed out automatically.
export const projects: Project[] = [
  {
    slug: "vibeslop",
    title: "Vibeslop",
    tagline: "The website you are currently getting ink on.",
    description:
      "A home for every vibecoded project, with a turf war in the header. Spray the hero, beat the slop, then scroll for the rest.",
    concept: "Canvas drawing and React server components",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    repo: "https://github.com/gabeamv/vibeslop",
  },
  {
    slug: "ink-physics",
    title: "Ink Physics",
    tagline: "Goop that sloshes when you shake the window.",
    description:
      "A tiny fluid sim where thousands of particles pretend to be paint. Drag to stir, double-click to dump in another bucket.",
    concept: "Particle simulation on the GPU",
    stack: ["WebGPU", "TypeScript"],
    repo: "https://github.com/gabeamv/vibeslop",
    youtube: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    sample: true,
  },
  {
    slug: "beat-goblin",
    title: "Beat Goblin",
    tagline: "Hum at it. It hums back worse.",
    description:
      "Records a few seconds of humming, guesses the notes, and turns them into a drum loop nobody asked for.",
    concept: "Audio signal processing",
    stack: ["Web Audio", "React"],
    repo: "https://github.com/gabeamv/vibeslop",
    youtube: "https://youtu.be/eRsGyueVLvQ",
    sample: true,
  },
  {
    slug: "tiny-shell",
    title: "Tiny Shell",
    tagline: "A terminal with far too much personality.",
    description:
      "A small shell that runs real commands, handles pipes, and makes fun of your typos before fixing them.",
    concept: "Processes, pipes and system calls",
    stack: ["Go"],
    repo: "https://github.com/gabeamv/vibeslop",
    youtube: "https://www.youtube.com/watch?v=R6MlUcmOul8",
    sample: true,
  },
];
