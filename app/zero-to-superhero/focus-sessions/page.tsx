import type { Metadata } from "next";
import { FlowIllustration } from "@/components/illustrations/flow-illustration";
import { GuideVisual } from "@/components/visuals/guide-visual";
import { EpisodeShell, Note, Part, Steps } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("focus-sessions");
const lede =
  "A focus session turns a planned block into time actually spent on it. Here's how to start one, run it, finish it, and what your focus score is really measuring.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function FocusSessions() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          Planning gets the work onto your calendar. A focus session is how you
          show up for it: a timer, fewer distractions, and a quick check at the
          end that keeps your plan honest.
        </p>
      </div>

      <Part number="01" label="Start" title="Start a session">
        <ul>
          <li>
            Open a block and press <strong>Start Focus</strong>.
          </li>
          <li>
            On the phone, Start Focus is in the details of a block or a task.
          </li>
          <li>
            If you use Stack (episode 12), hover a task and press{" "}
            <strong>F</strong>.
          </li>
        </ul>
        <p>Before you begin, the focus setup can:</p>
        <ul>
          <li>Block distracting websites, through the Superfocus Chrome extension.</li>
          <li>Block distracting apps on your phone.</li>
          <li>Play focus music.</li>
          <li>Set your Slack status so teammates know you&apos;re heads down.</li>
        </ul>
      </Part>

      <Part number="02" label="During" title="Run the session">
        <GuideVisual caption="The floating timer and Reality Tracking on the Mac.">
          <FlowIllustration />
        </GuideVisual>
        <p>
          The timer lets you pause and resume. In the desktop app, a{" "}
          <strong>floating timer</strong> stays on screen while you work and
          can shrink to a small bubble. When nothing is running, its{" "}
          <strong>Start next</strong> list offers today&apos;s remaining blocks
          and tasks.
        </p>
        <h3>Pomodoro</h3>
        <p>
          Turn on <strong>Pomodoro</strong> in Toolkit → Extensions to split a
          session into work and breaks: 25/5, 50/10, 90/15 or your own lengths.
          A short sound marks the end of each interval; pick it or turn it off
          on the same page.
        </p>
        <ul>
          <li>A break pauses the session, so focus time stops and blocking lifts.</li>
          <li>
            When a break ends you get a nudge. <strong>Back to focus</strong>{" "}
            resumes; <strong>Skip break</strong> gets you back early.
          </li>
        </ul>
      </Part>

      <Part number="03" label="Finish" title="Finish honestly">
        <p>
          The check mark on the timer marks the block done. Then the{" "}
          <strong>Focus session complete</strong> panel asks two things:
        </p>
        <Steps
          items={[
            <>
              <strong className="font-medium text-ink">Finished this task?</strong>{" "}
              Yes completes it. Not yet keeps the task open for another
              session.
            </>,
            <>
              <strong className="font-medium text-ink">How did it feel?</strong>{" "}
              Energizing or Draining. These ratings add up to energy insights
              over time (episode 13).
            </>,
          ]}
        />
        <p className="mt-6">
          Finishing also moves the block to the time you actually focused, so
          your calendar shows what really happened. Prefer to keep blocks as
          planned? Turn off <strong>Update block times after focus</strong> in
          Settings → General.
        </p>
      </Part>

      <Part number="04" label="Your score" title="What the focus score measures">
        <p>
          The score at the top right is mostly about doing what you planned:
        </p>
        <ul>
          <li>
            <strong>90%</strong> is the share of today&apos;s planned work you
            completed: scheduled blocks, plus the estimate of each task planned
            for today that has no block yet.
          </li>
          <li>
            <strong>10%</strong> comes from finishing your Coach sync.
          </li>
        </ul>
        <p>
          Protected time, all-day events, invites you haven&apos;t answered and
          planned tasks without an estimate don&apos;t count. To leave a block
          out, right-click it and choose <strong>Remove from focus score</strong>.
        </p>
        <Note lead="Use it as a mirror, not a grade.">
          A low score usually means the plan was too full, not that you
          failed. Plan a little less tomorrow and watch it climb.
        </Note>
      </Part>
    </EpisodeShell>
  );
}
