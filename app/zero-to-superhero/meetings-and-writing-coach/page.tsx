import type { Metadata } from "next";
import { EpisodeShell, Note, Part, Steps } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("meetings-and-writing-coach");
const lede =
  "Your coach can read your meetings and the messages you send, tell you what worked and what to try next, and help you get better at one thing at a time.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function MeetingsAndWritingCoach() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          So far your coach has worked with your plan: goals, calendar, tasks.
          These two extensions point it at how you work with other people: the
          meetings you run and the messages you write. Turn both on under{" "}
          <strong>Toolkit → Extensions</strong>.
        </p>
      </div>

      <Part number="01" label="Meetings Coach" title="A report after every meeting">
        <p>
          <strong>Meetings Coach</strong> reads the transcript of each work
          meeting and writes a report a few minutes later. Turn it on and
          connect <strong>Fathom</strong>, <strong>Granola</strong> or{" "}
          <strong>Grain</strong> under Sources on the same page.
        </p>
        <p>Each report has four parts:</p>
        <ul>
          <li>What worked well.</li>
          <li>What didn&apos;t work so well.</li>
          <li>Coach&apos;s recommendations.</li>
          <li>
            Your action items, which you can <strong>Add to your tasks</strong>{" "}
            one at a time or all at once.
          </li>
        </ul>
        <p>
          A coach mark shows on the meeting in your calendar: open it and press{" "}
          <strong>Open report</strong>. In the desktop app a card pops up, and{" "}
          <strong>Discuss with coach</strong> opens a chat about it. Personal
          or social recordings get no report.
        </p>
      </Part>

      <Part number="02" label="Writing Coach" title="Feedback on what you send">
        <Note lead="Writing Coach is in beta.">
          It may change as we learn from how people use it.
        </Note>
        <p>
          <strong>Writing Coach</strong> reads what you sent in the apps you
          pick as sources, like Gmail or Slack, and writes a{" "}
          <strong>writing report</strong>: what worked, what didn&apos;t, and
          what to try in your next messages.
        </p>
        <Steps
          items={[
            "Pick your sources on its page. Connect another app adds more.",
            "Choose daily or weekly, and the day and time.",
            <>
              Press <strong className="font-medium text-ink">Review now</strong> for
              a first report on what you sent in the last 7 days.
            </>,
          ]}
        />
        <p className="mt-6">
          Reports land in your journal (filter Writing reports), on a desktop
          card and as a phone notification. With fewer than five messages
          there&apos;s nothing to review yet, and they count toward the next
          report.
        </p>
        <p>
          Writing Coach only reads. It never sends or changes anything, and it
          keeps the report and the short excerpts it quotes, not your messages.
        </p>
      </Part>

      <Part number="03" label="Get better" title="Coaching loops: one thing at a time">
        <p>
          When the same thing comes up in a few reports, your coach suggests a{" "}
          <strong>coaching loop</strong>: one thing to work on, like letting
          others finish before you jump in, or putting the ask first.
        </p>
        <ul>
          <li>
            Every report grades it out of 10, with the moments that earned the
            grade and what to try next time.
          </li>
          <li>
            Press <strong>Add coaching loop</strong> to start it. You can
            reword it first.
          </li>
          <li>
            Or write your own with <strong>Add a coaching loop yourself</strong>.
            Not sure what to pick? <em>Brainstorm with your coach</em> suggests
            one from your recent reports.
          </li>
        </ul>
        <p>
          A coaching loop stays until you archive it, and you can have as many
          as you like. Archived ones keep their grades under{" "}
          <strong>Your coaching loops</strong> on the extension&apos;s page.
        </p>
        <Note lead="Not to be confused with Loops.">
          A coaching loop is a skill you&apos;re practising. Loops (episode 15)
          are jobs your coach runs for you.
        </Note>
      </Part>
    </EpisodeShell>
  );
}
