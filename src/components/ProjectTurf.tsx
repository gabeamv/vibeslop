import type { Project } from "@/data/projects";
import { dripPath, INK, turfFor } from "@/lib/ink";
import { youtubeId } from "@/lib/youtube";
import { GitHubIcon, YouTubeIcon } from "./icons";
import { Drips, Splat } from "./Ink";
import { Mascot } from "./Mascot";
import { VideoPlayer } from "./VideoPlayer";

type Props = {
  project: Project;
  index: number;
  /** Ground color of the section above, which drips into this one. */
  above: string;
};

export function ProjectTurf({ project, index, above }: Props) {
  const { ground, ink } = turfFor(index);
  const video = youtubeId(project.youtube);
  const flip = index % 2 === 1;

  return (
    <section
      id={project.slug}
      aria-labelledby={`${project.slug}-title`}
      className="relative isolate overflow-hidden pt-44 pb-28 text-ink sm:pt-56 sm:pb-36"
      style={{ background: ground }}
    >
      <Splat
        seed={index * 5 + 11}
        color={ink}
        className={`wobble absolute top-[4%] -z-10 w-[clamp(480px,50vw,760px)] ${flip ? "-right-[14vw]" : "-left-[14vw]"}`}
      />
      <Splat
        seed={index * 5 + 12}
        color={ink}
        className={`absolute bottom-4 -z-10 w-[max(18vw,200px)] ${flip ? "-left-16" : "-right-16"}`}
      />
      <Drips seed={index + 3} color={above} />

      <div
        className={`gutter grid items-center gap-x-16 gap-y-20 ${
          flip
            ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]"
            : "lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
        }`}
      >
        <div className={`relative ${flip ? "lg:order-2 lg:rotate-[1.5deg]" : "lg:-rotate-[1.5deg]"}`}>
          <div className="relative z-10 aspect-video overflow-hidden rounded-[28px] border-[10px] border-ink bg-ink sm:rounded-[40px] sm:border-[14px]">
            {video ? (
              <VideoPlayer id={video} title={project.title} ink={ink} seed={index} />
            ) : (
              <div className="flex size-full items-end justify-center gap-[4%] overflow-hidden bg-indigo px-[6%]">
                <p className="self-center font-display text-[clamp(1.25rem,3.4vw,2.75rem)] leading-none text-white">
                  Video still drying
                </p>
                <Mascot className="w-[38%] shrink-0 translate-y-[12%]" />
              </div>
            )}
          </div>
          <svg
            viewBox="0 0 800 140"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[6%] top-[calc(100%-18px)]"
          >
            <path d={dripPath(index + 21, 680, 55)} fill={INK} />
          </svg>
          {project.sample && (
            <p className="absolute -top-5 right-6 z-20 rotate-6 rounded-full bg-white px-5 py-2 text-sm font-extrabold">
              Sample
            </p>
          )}
        </div>

        <div>
          <h2
            id={`${project.slug}-title`}
            className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[.95] text-balance"
          >
            {project.title}
          </h2>
          <p className="mt-5 text-xl leading-snug font-extrabold text-balance sm:text-2xl">
            {project.tagline}
          </p>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed font-medium">
            {project.description}
          </p>

          <dl className="mt-7 grid gap-4 rounded-[26px] bg-ink p-6 text-white">
            <div>
              <dt className="text-sm font-bold" style={{ color: ground }}>
                Concept to learn
              </dt>
              <dd className="text-lg leading-snug font-bold">{project.concept}</dd>
            </div>
            <div>
              <dt className="text-sm font-bold" style={{ color: ground }}>
                Made with
              </dt>
              <dd className="text-lg leading-snug font-bold">{project.stack.join(", ")}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer" className="btn bg-white text-ink">
                <GitHubIcon /> See the repo
              </a>
            )}
            {video && (
              <a
                href={`https://www.youtube.com/watch?v=${video}`}
                target="_blank"
                rel="noreferrer"
                className="btn bg-ink text-white"
              >
                <YouTubeIcon /> Open on YouTube
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
