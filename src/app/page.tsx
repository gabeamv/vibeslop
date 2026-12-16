import { ChillButton } from "@/components/ChillButton";
import { ClickSplats } from "@/components/ClickSplats";
import { GitHubIcon } from "@/components/icons";
import { Drips, Splat } from "@/components/Ink";
import { Mascot } from "@/components/Mascot";
import { ProjectTurf } from "@/components/ProjectTurf";
import { Tape } from "@/components/Tape";
import { TurfWar } from "@/components/TurfWar";
import { projects } from "@/data/projects";
import { INK, turfFor } from "@/lib/ink";

const GITHUB = "https://github.com/gabeamv";
const TILTS = [-7, 4, -3, 6, 5, -4, 7, -5];

function Word({ text, from }: { text: string; from: number }) {
  return (
    <span className="block whitespace-nowrap">
      {[...text].map((letter, i) => (
        <span
          key={i}
          className="letter"
          style={
            {
              "--tilt": `${TILTS[from + i]}deg`,
              animationDelay: `${(from + i) * -0.27}s`,
            } as React.CSSProperties
          }
        >
          {letter}
        </span>
      ))}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <ClickSplats />
      <main>
        <TurfWar>
          <header className="gutter relative z-20 flex flex-wrap items-center justify-end gap-3 pt-5">
            <ChillButton />
            <a href={GITHUB} target="_blank" rel="noreferrer" className="btn bg-white text-ink">
              <GitHubIcon /> GitHub
            </a>
          </header>

          <div className="gutter relative grid grow items-center">
            <div className="relative z-10 pb-[54vw] md:pb-0">
              <h1
                aria-label="vibeslop"
                className="sticker font-display text-[min(25vw,9rem)] leading-[.88] md:text-[min(15.5vw,31svh,15rem)]"
              >
                <span aria-hidden="true">
                  <Word text="vibe" from={0} />
                  <Word text="slop" from={4} />
                </span>
              </h1>
              <p className="mt-6 max-w-[30ch] -rotate-1 rounded-[26px] bg-ink px-6 py-4 text-lg leading-snug font-bold text-white sm:text-xl">
                Fun vibecoded projects for concepts I eventually wanna learn.
              </p>
            </div>
            <Mascot className="bob absolute right-[4vw] bottom-2 w-[min(46vw,40svh)] md:right-[5vw] md:bottom-auto md:w-[min(34vw,60svh)]" />
          </div>
        </TurfWar>

        <nav aria-label="Projects" className="relative flow-root bg-ink pb-24">
          <Tape words={projects.map((p) => p.title)} />
          <ul className="gutter flex flex-wrap items-baseline justify-between gap-x-10 gap-y-8 pt-12">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <a
                  href={`#${p.slug}`}
                  className="block rounded-2xl font-display text-[clamp(2.25rem,5.6vw,5.25rem)] leading-none transition-transform duration-200 hover:scale-105 hover:-rotate-3"
                  style={{ color: turfFor(i).ground }}
                >
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {projects.map((project, i) => (
          <ProjectTurf
            key={project.slug}
            project={project}
            index={i}
            above={i === 0 ? INK : turfFor(i - 1).ground}
          />
        ))}
      </main>

      <footer className="relative isolate overflow-hidden bg-indigo pt-56">
        <Splat
          seed={64}
          color="#ff2a8d"
          className="wobble absolute -bottom-[14vw] -left-[8vw] -z-10 w-[46vw]"
        />
        <Drips seed={90} color={projects.length ? turfFor(projects.length - 1).ground : INK} />
        <div className="gutter flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <div className="pb-16">
            <p className="sticker font-display text-[clamp(2.5rem,8vw,7rem)] leading-[.95]">
              Stay
              <br />
              sloppy
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#top" className="btn bg-lime text-ink">
                Back to the turf war
              </a>
              <a href={GITHUB} target="_blank" rel="noreferrer" className="btn bg-white text-ink">
                <GitHubIcon /> gabeamv
              </a>
            </div>
          </div>
          <Mascot
            color="#1ff2dc"
            shade="#0aa8b8"
            cans="#ff8412"
            className="bob -mb-14 w-[min(70vw,340px)]"
          />
        </div>
      </footer>
    </>
  );
}
