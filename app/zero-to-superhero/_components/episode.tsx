import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, PlayCircle } from "lucide-react";
import {
  courseTitle,
  coursePath,
  episodeHref,
  episodes,
  getLevel,
  pad,
  type Episode,
} from "../_content/episodes";

export const linkClass =
  "font-medium text-ink underline decoration-rule underline-offset-4 hover:decoration-ink";

/** A numbered part of an episode, matching the guide's subpage sections. */
export function Part({
  number,
  label,
  title,
  children,
}: {
  number: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-rule pt-12 pb-12">
      <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em]">
        <span className="font-mono text-accent tabular-nums">{number}</span>
        <span className="h-px w-6 bg-rule" />
        <span className="text-faded">{label}</span>
      </div>
      <h2 className="mt-3 font-serif text-[1.75rem] leading-[1.2] font-medium tracking-[-0.01em] text-balance text-ink sm:text-[2rem]">
        {title}
      </h2>
      <div className="prose-guide mt-5">{children}</div>
    </section>
  );
}

/** A short aside with a bold lead-in, set off by the accent rule. */
export function Note({ lead, children }: { lead: string; children: ReactNode }) {
  return (
    <p className="mt-6 border-l-2 border-accent pl-4 text-[0.95rem] leading-relaxed text-ink/70">
      <span className="font-medium text-ink">{lead} </span>
      {children}
    </p>
  );
}

/** Term and definition rows, as used on the season planning guide. */
export function Terms({ items }: { items: Array<{ term: string; children: ReactNode }> }) {
  return (
    <dl className="mt-6 divide-y divide-rule rounded-2xl border border-rule bg-white/60">
      {items.map((item) => (
        <div key={item.term} className="grid gap-1 px-5 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
          <dt className="font-serif text-lg leading-snug font-medium text-ink">{item.term}</dt>
          <dd className="text-[0.98rem] leading-relaxed text-ink/75">{item.children}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Numbered steps, matching the guide's ordered lists. */
export function Steps({ items }: { items: ReactNode[] }) {
  return (
    <ol className="mt-4 space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-4 text-[1.0625rem] leading-relaxed text-ink/85">
          <span className="font-mono text-sm leading-[1.9] text-accent tabular-nums">{i + 1}</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function VideoSlot() {
  return (
    <div className="mt-10 flex items-center gap-4 rounded-2xl border border-dashed border-rule bg-white/50 px-5 py-4">
      <PlayCircle className="size-6 shrink-0 text-faded" aria-hidden />
      <p className="text-[0.95rem] leading-relaxed text-faded">
        The video for this episode is on its way. Everything it covers is
        written below.
      </p>
    </div>
  );
}

function NextUp({ episode }: { episode: Episode }) {
  const next = episodes.find((e) => e.number === episode.number + 1);

  if (!next) {
    return (
      <div className="rounded-2xl border border-rule bg-white p-7 sm:p-8">
        <p className="text-[0.95rem] leading-relaxed text-ink/75">
          That&apos;s the whole series. You don&apos;t need all of it: keep
          what helps, drop what doesn&apos;t, and come back to any episode when
          you&apos;re ready for the next step. Every season goes round the same
          cycle, a little better each time.
        </p>
      </div>
    );
  }

  const body = (
    <>
      <div className="flex-1">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
          Next · Episode {pad(next.number)}
        </p>
        <p className="mt-2 font-serif text-[1.4rem] leading-snug font-medium text-ink">
          {next.title}
        </p>
        <p className="mt-1 text-[0.95rem] leading-relaxed text-ink/70">{next.summary}</p>
      </div>
      {next.published ? (
        <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors group-hover:bg-ink/85 sm:self-center">
          Continue
          <ArrowRight className="size-4" aria-hidden />
        </span>
      ) : (
        <span className="shrink-0 self-start rounded-full border border-rule px-3 py-1.5 text-sm font-medium text-faded sm:self-center">
          Coming soon
        </span>
      )}
    </>
  );

  const className =
    "flex flex-col gap-5 rounded-2xl border border-rule bg-white p-7 sm:flex-row sm:items-center sm:p-8";

  return next.published ? (
    <Link href={episodeHref(next)} className={`group ${className}`}>
      {body}
    </Link>
  ) : (
    <div className={className}>{body}</div>
  );
}

/** The frame every episode page shares: header, video slot, body, next episode. */
export function EpisodeShell({
  episode,
  lede,
  children,
}: {
  episode: Episode;
  lede: string;
  children: ReactNode;
}) {
  const level = getLevel(episode.level);
  const previous = episodes.find((e) => e.number === episode.number - 1);

  return (
    <>
      <main id="top" className="mx-auto max-w-[680px] px-6 pt-10 pb-24 sm:pt-14">
        <Link
          href={coursePath}
          className="inline-flex items-center gap-1.5 rounded-full py-1 text-sm font-medium text-faded transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Zero to Superhero
        </Link>

        <header className="mt-12 sm:mt-16">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.14em]">
            <span className="font-mono text-accent tabular-nums">Episode {pad(episode.number)}</span>
            <span className="h-px w-6 bg-rule" />
            <span className="text-faded">
              Level {level.number} · {level.name}
            </span>
            <span className="h-px w-6 bg-rule" />
            <span className="text-faded">About {episode.minutes} min read</span>
          </div>
          <h1 className="mt-5 font-serif text-[2.6rem] leading-[1.05] font-medium tracking-[-0.02em] text-balance sm:text-[3.5rem]">
            {episode.title}
          </h1>
          <p className="mt-5 font-serif text-xl leading-snug text-pretty text-faded italic">{lede}</p>
        </header>

        <VideoSlot />

        <div className="mt-12">{children}</div>

        <NextUp episode={episode} />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm font-medium text-faded">
          {previous ? (
            <Link
              href={episodeHref(previous)}
              className="group flex items-center gap-2 transition-colors hover:text-ink"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
              {previous.title}
            </Link>
          ) : (
            <Link href={coursePath} className="group flex items-center gap-2 transition-colors hover:text-ink">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden />
              All episodes
            </Link>
          )}
        </div>
      </main>

      <CourseFooter />
    </>
  );
}

export function CourseFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-sm text-faded">
        <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <Link href={coursePath} className="transition-colors hover:text-ink">
            {courseTitle}
          </Link>
          <Link href="/" className="transition-colors hover:text-ink">
            How I use Superfocus
          </Link>
        </span>
        <a href="#top" className="transition-colors hover:text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
