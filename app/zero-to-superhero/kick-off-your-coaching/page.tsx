import type { Metadata } from "next";
import { CoachingIllustration } from "@/components/illustrations/coaching-illustration";
import { GuideVisual } from "@/components/visuals/guide-visual";
import { EpisodeShell, Note, Part, Steps } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("kick-off-your-coaching");
const lede =
  "A short tour shows you around, then a first conversation with your coach sets up the rest. You finish with your Coach sync booked and your first coach read.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function KickOffYourCoaching() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          Once your season is planned, Superfocus shows you around and then
          asks you to kick off your coaching. The kickoff is the single most
          useful ten minutes you&apos;ll spend in the app: it connects the
          pieces from episode 1 to your real calendar and your real tasks.
        </p>
      </div>

      <Part number="01" label="The tour" title="Take the walkthrough">
        <p>A short walkthrough points out where everything lives:</p>
        <ul>
          <li>Your season goals, where the work starts.</li>
          <li>
            Dragging a task onto today to give it a real place, and dragging a
            goal onto the calendar to protect time for it.
          </li>
          <li>Support areas, which hold everything else.</li>
          <li>Toolkit, with your integrations and extensions.</li>
          <li>The Journal, which keeps what happened.</li>
          <li>The Coach panel and the coach bar, where you can ask anything.</li>
        </ul>
        <p>
          Missed something? <strong>Replay walkthrough</strong> in your account
          menu runs it again.
        </p>
      </Part>

      <Part number="02" label="Start" title="Start now, or put it on your calendar">
        <p>
          The tour ends with{" "}
          <strong>Last thing: let&apos;s kick off your coaching</strong>.
        </p>
        <ul>
          <li>
            <strong>Start</strong> opens the kickoff straight away.
          </li>
          <li>
            <strong>Later</strong> lets your coach suggest a time and put it on
            your calendar. Press Start on that block when it comes.
          </li>
        </ul>
        <p>
          You can also start it any time from <strong>Kick off coaching</strong>{" "}
          at the top of the app, or from the card on the Coach page. It runs on
          the web and in the desktop app.
        </p>
      </Part>

      <Part number="03" label="The conversation" title="What happens in the kickoff">
        <p>
          The kickoff is an open conversation with your coach, usually 5 to 10
          minutes. It covers:
        </p>
        <Steps
          items={[
            "Your goals, and what's really behind them.",
            "Your calendar and your tasks.",
            "How you like to work and plan.",
            "The rest of today.",
            "When you'll meet your coach from now on.",
          ]}
        />
        <p className="mt-6">
          You can skip or reorder any part. If you stop halfway, it picks up
          where you left off.
        </p>
        <p>Along the way, your coach can do some of the setup for you:</p>
        <ul>
          <li>Connect your calendar, so your meetings show up.</li>
          <li>
            Bring in your tasks from Todoist, Google Tasks, a file, pasted notes
            or a screenshot.
          </li>
          <li>Help you plan the rest of today.</li>
          <li>
            Show you how to drag tasks, set up protected time, use Stack or
            start a focus session.
          </li>
        </ul>
        <Note lead="Be candid.">
          Everything you share here shapes how your coach works with you. If
          your evenings are sacred or Mondays are chaos, say so.
        </Note>
      </Part>

      <Part number="04" label="The result" title="Your Coach sync and first coach read">
        <GuideVisual caption="A coach read: where the season is heading, and what to adjust.">
          <CoachingIllustration />
        </GuideVisual>
        <p>
          The kickoff ends once your <strong>Coach sync</strong> is on your
          calendar. That&apos;s usually a 15-minute Daily Coach sync, and you
          can add a Weekly Coach sync too. These are the regular check-ins that
          keep your plan honest.
        </p>
        <p>
          Then your coach writes your <strong>first coach read</strong>: how
          each goal looks, whether it&apos;s On track, needs to Adjust or is
          Off track, and the next steps it suggests. It may also suggest
          extensions or loops that fit what you shared. The Coach page unlocks
          at the same time.
        </p>
        <p>
          From here on, every Coach sync updates the read. Episode 8 covers how
          to get the most out of it.
        </p>
      </Part>
    </EpisodeShell>
  );
}
