import type { Metadata } from "next";
import { GuideVisual } from "@/components/visuals/guide-visual";
import { WeeklySyncVisual } from "@/components/visuals/weekly-sync";
import { EpisodeShell, Note, Part, Steps } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("working-with-your-coach");
const lede =
  "Coach syncs, the coach read and the chat work together. Here's what each one does, and how to steer your coach so it fits the way you work.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function WorkingWithYourCoach() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          Your coach gets more useful the more it knows about your goals, your
          calendar and how your weeks really go. Most of that comes from three
          places: the syncs on your calendar, the coach read they produce, and
          the conversations you have in between.
        </p>
      </div>

      <Part number="01" label="Check in" title="Your Coach syncs">
        <p>
          A <strong>Coach sync</strong> is a regular check-in on your calendar,
          set up in the coaching kickoff. Press <strong>Start</strong> on its
          block, on the web, the desktop app or your phone. In each one, your
          coach:
        </p>
        <Steps
          items={[
            "Lets you tick off finished blocks.",
            "Looks at what happened since the last sync.",
            "Asks how each goal went.",
            "Helps you plan ahead until the next sync.",
            "Writes a new coach read.",
          ]}
        />
        <p className="mt-6">
          The <strong>Daily Coach sync</strong> is usually 15 minutes. A{" "}
          <strong>Weekly Coach sync</strong>, about 30 minutes, goes further:
          what would make the coming week a success, constraints missing from
          your calendar, and changes to your milestones.
        </p>
      </Part>

      <Part number="02" label="Make it yours" title="Change how a sync runs">
        <GuideVisual caption="The coach can break a season goal into weekly milestones. Accept or reject.">
          <WeeklySyncVisual />
        </GuideVisual>
        <ul>
          <li>
            <strong>Tell your coach</strong>, in the sync or any chat. It keeps
            a note for each sync and follows it next time.
          </li>
          <li>
            <strong>Edit the prompt</strong> under Settings → Coach → Coach
            syncs, where you can also see earlier versions or reset to the
            default.
          </li>
          <li>
            <strong>Move or resize the block</strong> on your calendar to
            change its time, days or length.
          </li>
        </ul>
      </Part>

      <Part number="03" label="Where you stand" title="Read your coach read">
        <p>
          The <strong>coach read</strong> is your coach&apos;s view of how
          each goal is really going: <strong>On track</strong>,{" "}
          <strong>Adjust</strong> or <strong>Off track</strong>. Find it in the
          Coach panel, with Day X of Y in your season and a chart of each
          goal&apos;s path.
        </p>
        <p>
          <strong>See full read</strong> opens the Coach page, which adds
          analytics, habits and energy. The read updates after every Coach
          sync. Skip your weekly sync and it refreshes on its own about a day
          later.
        </p>
        <h3>Next steps</h3>
        <p>
          Under the read, <strong>Next steps</strong> shows one card at a time:
          a question to answer, a change ready to keep, or something to set up
          together. You can:
        </p>
        <ul>
          <li>Answer or keep it.</li>
          <li>
            <strong>Pass</strong>, and say why.
          </li>
          <li>
            Choose <strong>I&apos;ll come back to it</strong> to keep it for
            later.
          </li>
          <li>
            <strong>Talk it through</strong> to open a chat about it.
          </li>
        </ul>
      </Part>

      <Part number="04" label="Any time" title="Talk to your coach">
        <p>
          You don&apos;t have to wait for a sync. Press <strong>/</strong> to
          type to your coach or <strong>V</strong> to talk, or hold the
          microphone button and release when you&apos;re done. You can attach
          up to four images, like a screenshot of a plan or a photo of a
          whiteboard.
        </p>
        <p>A few things worth asking:</p>
        <ul>
          <li>
            <strong>&ldquo;Show me my week&rdquo;</strong> or{" "}
            <strong>&ldquo;When do I focus best?&rdquo;</strong> for a chart of
            your own data.
          </li>
          <li>
            <strong>&ldquo;How did my week go?&rdquo;</strong> for a report with
            what worked, what slipped and what to do next.
          </li>
          <li>
            <strong>&ldquo;Show me the month&rdquo;</strong> and it opens the
            view for you, or points at the block you asked about.
          </li>
        </ul>
      </Part>

      <Part number="05" label="You decide" title="Keep or discard what it suggests">
        <p>
          When your coach suggests changes to your calendar or tasks, they show
          as <strong>drafts</strong> on the calendar and in a list above the
          chat box. Nothing is saved until you keep it:
        </p>
        <ul>
          <li>Drag, resize or edit a draft before keeping it.</li>
          <li>Untick the changes you don&apos;t want.</li>
          <li>
            Press <strong>Keep all</strong>, or <strong>Discard</strong> to drop
            them.
          </li>
        </ul>
        <Note lead="What your coach knows.">
          Settings → Coach shows Coach understanding, how much your coach has
          learned about you, with Manage memory to review it. You can also set
          the language it answers in.
        </Note>
      </Part>
    </EpisodeShell>
  );
}
