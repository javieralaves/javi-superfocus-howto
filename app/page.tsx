import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GuideVisual } from "@/components/visuals/guide-visual";
import { RhythmLoop } from "@/components/visuals/rhythm-loop";
import { Checklist } from "./_components/checklist";
import { ProgressBar } from "./_components/progress-bar";
import { TocRail, type TocItem } from "./_components/toc";
import { rhythm, sections } from "./_content/sections";

const summaryId = "what-it-comes-down-to";
const introId = "start-here";
const overviewUrl = "https://www.youtube.com/watch?v=zygOP8H0H1E";
const bookingUrl = "https://cal.com/javi-sf/chat";
const summaryNumber = String(sections.length + 1).padStart(2, "0");

const tocItems: TocItem[] = [
  { id: introId, number: "00", title: "Start with the overview" },
  ...sections.map(({ id, number, shortTitle }) => ({
    id,
    number,
    title: shortTitle,
  })),
  { id: summaryId, number: summaryNumber, title: "What it comes down to" },
];

function SectionHeader({
  number,
  cadence,
  title,
  lede,
}: {
  number: string;
  cadence: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="mb-8">
      <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em]">
        <span className="font-mono text-accent tabular-nums">{number}</span>
        <span className="h-px w-6 bg-rule" />
        <span className="text-faded">{cadence}</span>
      </div>
      <h2 className="mt-4 font-serif text-[2rem] leading-[1.15] font-medium tracking-[-0.01em] text-balance text-ink sm:text-[2.5rem]">
        {title}
      </h2>
      <p className="mt-3 font-serif text-xl leading-snug text-pretty text-faded italic">
        {lede}
      </p>
    </header>
  );
}

export default function Home() {
  return (
    <>
      <ProgressBar />

      <main id="top">
        <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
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
              <p className="text-sm text-faded">
                Part of the team building Superfocus
              </p>
            </div>
          </div>
          <h1 className="mt-8 max-w-4xl font-serif text-[3.25rem] leading-[1.02] font-medium tracking-[-0.025em] text-balance sm:text-7xl lg:text-[5.5rem]">
            How I use <span className="italic">Superfocus</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-pretty text-ink/75 sm:text-xl">
            How I plan my time, work toward my goals, and reflect on my
            progress. People organize their time differently, and what works
            for me won&apos;t necessarily work for everyone. But I&apos;ve found
            a relatively simple routine that helps me stay focused, keep my
            plans realistic, and get useful feedback from the coach.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-faded">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-accent" />
              {sections.length + 1} sections
            </span>
            <span>About 10 min read</span>
            <a
              href={`#${introId}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-medium text-paper transition-colors hover:bg-ink/85"
            >
              Start reading
              <span aria-hidden>↓</span>
            </a>
          </div>

          <dl className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
            {rhythm.map((item) => (
              <div key={item.label} className="bg-paper p-6">
                <dt className="text-xs font-medium uppercase tracking-[0.14em] text-accent">
                  {item.label}
                </dt>
                <dd className="mt-2.5 text-[0.95rem] leading-relaxed text-ink/80">
                  {item.text}
                </dd>
              </div>
            ))}
          </dl>

          <Link
            href="/zero-to-superhero"
            className="group mt-6 flex flex-col gap-3 rounded-2xl border border-rule bg-white/60 p-6 transition-colors hover:bg-white sm:flex-row sm:items-center sm:justify-between"
          >
            <span>
              <span className="block text-xs font-medium uppercase tracking-[0.14em] text-accent">
                New · Step-by-step series
              </span>
              <span className="mt-1.5 block font-serif text-xl leading-snug font-medium text-ink">
                From zero to superhero with Superfocus
              </span>
              <span className="mt-1 block text-[0.95rem] leading-relaxed text-ink/70">
                New to Superfocus? Start here for the complete tour, from the
                basics to the advanced features.
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-medium text-faded transition-colors group-hover:text-ink sm:self-center">
              Start the series
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>
        </section>

        <div className="mx-auto max-w-6xl px-6 pb-32">
          <details className="group mx-auto mb-12 max-w-[680px] rounded-xl border border-rule bg-white/50 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-medium">
              Contents
              <span
                aria-hidden
                className="text-faded transition-transform group-open:rotate-180"
              >
                ↓
              </span>
            </summary>
            <ol className="border-t border-rule px-5 py-3">
              {tocItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex gap-3 py-1.5 text-sm text-faded hover:text-ink"
                  >
                    <span className="w-5 font-mono text-xs leading-5 text-accent">
                      {item.number}
                    </span>
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          <TocRail items={tocItems} />

          <div>
            <article className="mx-auto max-w-[680px]">
              <section id={introId} className="scroll-mt-8 pb-16">
                <SectionHeader
                  number="00"
                  cadence="Before you start"
                  title="Start with the overview from Ali"
                  lede="The bigger picture: what Superfocus is and the philosophy behind it."
                />
                <a
                  href={overviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-[30px] border border-rule bg-white/55 p-2 shadow-[0_1px_0_rgba(0,0,0,0.02),0_24px_48px_-32px_rgba(15,15,25,0.22)] transition-shadow hover:shadow-[0_1px_0_rgba(0,0,0,0.02),0_28px_56px_-28px_rgba(15,15,25,0.3)]"
                >
                  <span className="relative block aspect-video overflow-hidden rounded-[24px] bg-paper-deep">
                    <Image
                      src="/ali-headshot.png"
                      alt="Ali Abdaal, cofounder of Superfocus"
                      fill
                      sizes="(min-width: 720px) 664px, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="flex size-16 items-center justify-center rounded-full bg-white/90 shadow-lg backdrop-blur transition-transform duration-300 group-hover:scale-105">
                        <svg viewBox="0 0 24 24" className="size-6 translate-x-px fill-ink" aria-hidden>
                          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                        </svg>
                      </span>
                    </span>
                    <span className="absolute right-5 bottom-4 left-5 flex items-end justify-between gap-4 text-white">
                      <span>
                        <span className="block text-sm font-medium">Ali Abdaal</span>
                        <span className="block text-sm text-white/75">Cofounder of Superfocus</span>
                      </span>
                      <span className="text-sm text-white/75">Watch on YouTube</span>
                    </span>
                  </span>
                </a>
                <div className="prose-guide mt-10">
                  <p>
                    Before getting into my own routine, I&apos;d recommend
                    watching Ali&apos;s overview. It covers what Superfocus is,
                    how the pieces fit together, and the broader philosophy
                    behind it. Everything that follows is one way of putting
                    that into practice.
                  </p>
                </div>
              </section>

              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-8 border-t border-rule pt-14 pb-16 first:border-t-0 first:pt-0"
                >
                  <SectionHeader {...section} />
                  {section.visual && (
                    <GuideVisual caption={section.visual.caption}>
                      {section.visual.node}
                    </GuideVisual>
                  )}
                  <div className="prose-guide">{section.body}</div>
                  {section.after === "checklist" && (
                    <div className="mt-12">
                      <Checklist />
                    </div>
                  )}
                </section>
              ))}

              <section
                id={summaryId}
                className="scroll-mt-8 border-t border-rule pt-14"
              >
                <SectionHeader
                  number={summaryNumber}
                  cadence="Summary"
                  title="What it all comes down to"
                  lede="My approach to Superfocus is relatively straightforward."
                />

                <RhythmLoop items={rhythm} />

                <div className="prose-guide mt-12">
                  <p>
                    I don&apos;t expect every day to go according to plan, and I
                    don&apos;t need Superfocus to make every decision for me.
                  </p>
                  <p>
                    What I value is having a system that helps me connect what I
                    want to accomplish with how I actually spend my time, while
                    giving me an opportunity to reflect and improve along the
                    way.
                  </p>
                  <p>
                    When I need help connecting recent work to my plan, I can
                    bring in more context through a connected AI assistant. The
                    routine works without one.
                  </p>
                </div>

                <div className="mt-14 rounded-2xl bg-ink p-8 text-paper sm:p-10">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#a99cf2]">
                    In short
                  </p>
                  <p className="mt-4 font-serif text-[1.65rem] leading-snug text-pretty sm:text-3xl">
                    That&apos;s ultimately how I use Superfocus: as a planning
                    system, a source of accountability, and a coach that becomes
                    more helpful as it understands my goals, preferences, and
                    progress.
                  </p>
                </div>

                <aside className="mt-6 flex flex-col gap-6 rounded-2xl border border-rule bg-white/60 p-6 sm:flex-row sm:items-center sm:p-7">
                  <span
                    aria-hidden="true"
                    className="flex size-14 shrink-0 items-center justify-center self-start rounded-full bg-white ring-1 ring-rule sm:self-center"
                  >
                    <svg viewBox="0 0 127 127" className="size-6">
                      <path
                        d="M27.2 80c0 7.3-5.9 13.2-13.2 13.2C6.7 93.2.8 87.3.8 80c0-7.3 5.9-13.2 13.2-13.2h13.2V80zm6.6 0c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2v33c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V80z"
                        fill="#E01E5A"
                      />
                      <path
                        d="M47 27c-7.3 0-13.2-5.9-13.2-13.2C33.8 6.5 39.7.6 47 .6c7.3 0 13.2 5.9 13.2 13.2V27H47zm0 6.7c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H13.9C6.6 60.1.7 54.2.7 46.9c0-7.3 5.9-13.2 13.2-13.2H47z"
                        fill="#36C5F0"
                      />
                      <path
                        d="M99.9 46.9c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H99.9V46.9zm-6.6 0c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V13.8C66.9 6.5 72.8.6 80.1.6c7.3 0 13.2 5.9 13.2 13.2v33.1z"
                        fill="#2EB67D"
                      />
                      <path
                        d="M80.1 99.8c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V99.8h13.2zm0-6.6c-7.3 0-13.2-5.9-13.2-13.2 0-7.3 5.9-13.2 13.2-13.2h33.1c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H80.1z"
                        fill="#ECB22E"
                      />
                    </svg>
                  </span>
                  <div className="flex-1">
                    <p className="text-lg font-medium text-ink">
                      Join the Superfocus community
                    </p>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink/70">
                      We have a Slack community where you can connect with other
                      Superfocus users, ask questions, share experiences, and
                      stay up to date with what we&apos;re building. Open
                      Superfocus and go to{" "}
                      <strong className="font-medium text-ink">
                        Settings → Help &amp; resources → Join community
                      </strong>{" "}
                      to join.
                    </p>
                  </div>
                </aside>

                <div className="mt-6 flex flex-col gap-6 rounded-2xl border border-rule bg-white/60 p-6 sm:flex-row sm:items-center sm:p-7">
                  <span className="relative shrink-0 self-start sm:self-center">
                    <Image
                      src="/javi.jpeg"
                      alt="Javier Alaves"
                      width={56}
                      height={56}
                      className="size-14 rounded-full object-cover ring-1 ring-rule"
                    />
                    <span className="absolute -right-1 -bottom-1 flex size-6 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-rule">
                      <img src="/sf-logo.svg" alt="Superfocus" className="size-3.5" />
                    </span>
                  </span>
                  <div className="flex-1">
                    <p className="text-lg font-medium text-ink">
                      Need a hand with Superfocus?
                    </p>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink/70">
                      If you&apos;re stuck, want help setting things up, or just
                      want to talk through how you use it, book a 30-minute chat
                      with me. Happy to help with anything.
                    </p>
                  </div>
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-ink/85 sm:self-center"
                  >
                    Book a chat
                  </a>
                </div>
              </section>
            </article>
          </div>
        </div>
      </main>

      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-10 text-sm text-faded">
          <span>How I Use Superfocus · A personal guide</span>
          <a href="#top" className="transition-colors hover:text-ink">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
