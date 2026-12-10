import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CourseFooter, linkClass } from "./_components/episode";
import { courseTitle, episodeHref, episodes, levels, pad } from "./_content/episodes";

const description =
  "A step-by-step series that takes you from a brand-new Superfocus account to running your season with your coach, on every device.";

export const metadata: Metadata = {
  title: courseTitle,
  description,
};

const first = episodes[0];
const published = episodes.filter((e) => e.published).length;

export default function ZeroToSuperhero() {
  return (
    <>
      <main id="top">
        <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-20">
          <div className="flex items-center gap-3">
            <Image
              src="/javi.jpeg"
              alt="Javier Alaves"
              width={40}
              height={40}
              preload
              className="size-10 rounded-full object-cover ring-1 ring-rule"
            />
            <div className="leading-tight">
              <p className="text-sm font-medium text-ink">Javier Alaves</p>
              <p className="text-sm text-faded">Part of the team building Superfocus</p>
            </div>
          </div>
          <h1 className="mt-8 max-w-4xl font-serif text-[3.25rem] leading-[1.02] font-medium tracking-[-0.025em] text-balance sm:text-7xl lg:text-[5.5rem]">
            From zero to <span className="italic">superhero</span> with Superfocus
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-ink/75 sm:text-xl">
            A step-by-step series, from the very basics to the advanced features.
            Start with a brand-new account and end up running your season with
            your coach, on your computer, your phone and inside your other AI
            tools.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-faded">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent" />
              {episodes.length} episodes in {levels.length} levels
            </span>
            <span>
              {published === episodes.length
                ? `All ${episodes.length} written`
                : `${published} of ${episodes.length} written so far`}
            </span>
            <Link
              href={episodeHref(first)}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-medium text-paper transition-colors hover:bg-ink/85"
            >
              Start with episode 1
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </section>

        <div className="mx-auto max-w-[760px] px-6 pb-24">
          <div className="prose-guide pb-12">
            <p>
              Each episode covers one topic and takes a few minutes to read.
              Videos for each one are on the way. Until then, everything is
              written here, and episodes are added as they&apos;re ready.
            </p>
            <p>
              Looking for how I personally run my week instead? That&apos;s{" "}
              <Link href="/" className={linkClass}>
                How I use Superfocus
              </Link>
              , my own routine. This series is the complete tour.
            </p>
          </div>

          <ol className="space-y-14">
            {levels.map((level) => (
              <li key={level.number} className="border-t border-rule pt-10">
                <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em]">
                  <span className="font-mono text-accent tabular-nums">Level {level.number}</span>
                  <span className="h-px w-6 bg-rule" />
                  <span className="text-faded">{level.name}</span>
                </div>
                <p className="mt-3 font-serif text-xl leading-snug text-pretty text-faded italic">
                  {level.summary}
                </p>

                <ol className="mt-6 divide-y divide-rule overflow-hidden rounded-2xl border border-rule bg-white/60">
                  {episodes
                    .filter((e) => e.level === level.number)
                    .map((episode) => {
                      const row = (
                        <>
                          <span className="w-7 shrink-0 font-mono text-sm leading-7 text-accent tabular-nums">
                            {pad(episode.number)}
                          </span>
                          <span className="flex-1">
                            <span
                              className={`block font-serif text-lg leading-snug font-medium ${
                                episode.published ? "text-ink" : "text-ink/55"
                              }`}
                            >
                              {episode.title}
                            </span>
                            <span className="mt-0.5 block text-[0.95rem] leading-relaxed text-ink/65">
                              {episode.summary}
                            </span>
                          </span>
                          {episode.published ? (
                            <span className="flex shrink-0 items-center gap-1.5 text-sm leading-7 text-faded transition-colors group-hover:text-ink">
                              {episode.minutes} min
                              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                            </span>
                          ) : (
                            <span className="shrink-0 text-sm leading-7 text-faded">Coming soon</span>
                          )}
                        </>
                      );

                      return (
                        <li key={episode.slug}>
                          {episode.published ? (
                            <Link
                              href={episodeHref(episode)}
                              className="group flex gap-4 px-5 py-4 transition-colors hover:bg-white"
                            >
                              {row}
                            </Link>
                          ) : (
                            <div className="flex gap-4 px-5 py-4">{row}</div>
                          )}
                        </li>
                      );
                    })}
                </ol>
              </li>
            ))}
          </ol>
        </div>
      </main>

      <CourseFooter />
    </>
  );
}
