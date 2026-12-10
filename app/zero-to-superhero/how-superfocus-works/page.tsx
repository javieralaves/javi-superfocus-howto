import type { Metadata } from "next";
import { GuideVisual } from "@/components/visuals/guide-visual";
import { SeasonStructureVisual } from "@/components/visuals/season-structure";
import { EpisodeShell, Note, Part, Terms } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("how-superfocus-works");
const lede =
  "Five ideas carry the whole product: seasons, goals, tasks, blocks and the coach. Here's how they fit together.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function HowSuperfocusWorks() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          Superfocus plans your time around what matters this season, then
          gives you a coach that keeps you honest about it. Most to-do apps
          start from the list of things to do. Superfocus starts from what
          you&apos;re trying to achieve, and works down to the hours in your
          week.
        </p>
        <p>
          This episode is the map. The rest of the series walks each part of it
          in order.
        </p>
      </div>

      <Part number="01" label="The big picture" title="A season is the stretch you plan around">
        <p>
          A <strong>season</strong> is a fixed stretch of time you plan your
          goals around. It&apos;s 12 weeks by default, long enough to make real
          progress and short enough to stay focused. You can also pick 4 weeks
          or set your own end date.
        </p>
        <p>
          At the end of a season you look back, keep what&apos;s still worth
          working toward, and plan the next one. That cycle is what the whole
          product is built around.
        </p>
      </Part>

      <Part number="02" label="What matters" title="Season goals and support areas">
        <GuideVisual caption="A goal is something you're working toward. A support area is something you keep looking after.">
          <SeasonStructureVisual />
        </GuideVisual>
        <p>Everything you care about this season lives in one of three places:</p>
        <Terms
          items={[
            {
              term: "Season goals",
              children: (
                <>
                  What you&apos;re deliberately working toward. Each one is{" "}
                  <strong className="font-medium text-ink">Core</strong> (essential
                  this season) or{" "}
                  <strong className="font-medium text-ink">Secondary</strong> (nice
                  to achieve).
                </>
              ),
            },
            {
              term: "Support areas",
              children: (
                <>
                  Ongoing parts of life that need time but have no finish line,
                  like Health or Admin.
                </>
              ),
            },
            {
              term: "Inbox",
              children: <>Tasks that don&apos;t belong to a goal yet.</>,
            },
          ]}
        />
        <p className="mt-6">
          Inside a goal you can add <strong>milestones</strong>, checkpoints
          with an optional target date, to break the work into stages.
        </p>
      </Part>

      <Part number="03" label="The work" title="Tasks are the work, blocks are the time">
        <p>
          A <strong>task</strong> is something you want done. A{" "}
          <strong>block</strong> is time on your calendar. Drag a task onto the
          calendar and it gets a block. One task can have several blocks, for
          example three one-hour sessions.
        </p>
        <p>
          <strong>Protected time</strong> is a window you reserve for a goal
          before you know exactly which tasks will go in it. It&apos;s how you
          make sure the important things get time, even in a busy week.
        </p>
        <Note lead="Why the split matters.">
          Deciding something matters, giving it time, and doing it are three
          different moments. Superfocus lets you make each one when you&apos;re
          ready, instead of all at once.
        </Note>
      </Part>

      <Part number="04" label="Accountability" title="The coach keeps you honest">
        <p>
          Your coach is an AI that knows your goals, your calendar and how your
          weeks actually go. You meet it in a short{" "}
          <strong>Coach sync</strong> that sits on your calendar, usually 15
          minutes a day, plus an optional weekly one.
        </p>
        <p>
          After each sync it writes a <strong>coach read</strong>: whether each
          goal is <strong>On track</strong>, needs to <strong>Adjust</strong>{" "}
          or is <strong>Off track</strong>, with next steps to improve your
          odds. You can also talk to it any time, by typing or by voice.
        </p>
      </Part>

      <Part number="05" label="Finding your way" title="A quick tour of the screen">
        <ul>
          <li>
            <strong>The left rail</strong> lists Coach, Toolkit, Tasks and
            Journal, then your season goals and support areas. Click one to open
            it next to the calendar.
          </li>
          <li>
            <strong>The calendar</strong> fills the middle. Day, Week and Month
            are at the top, with Today next to the date.
          </li>
          <li>
            <strong>Your focus score</strong> sits at the top right. It
            measures how much of the work you planned for today you actually
            did.
          </li>
          <li>
            <strong>Toolkit</strong> is where Superfocus adapts to you:
            integrations like your calendar, and optional extensions.
          </li>
        </ul>
        <p>
          Superfocus works on the web, as a desktop app for Mac and Windows,
          and on iPhone and Android. Setup happens on a computer; your phone is
          the companion you carry around.
        </p>
      </Part>
    </EpisodeShell>
  );
}
