import type { Metadata } from "next";
import { GuideVisual } from "@/components/visuals/guide-visual";
import { StayUpToDateVisual } from "@/components/visuals/stay-up-to-date";
import { EpisodeShell, Note, Part, Steps, Terms } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("capture-everything");
const lede =
  "The fastest ways to get a task, a pile of thoughts or a note into Superfocus, from any app and any device.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function CaptureEverything() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          Things come up all day: a task in a meeting, an idea in the shower, a
          thread you need to act on. If capturing them is slow, they end up
          somewhere else. Superfocus has three ways in, each built for a
          different moment.
        </p>
      </div>

      <Part number="01" label="One thing" title="Quick add a task">
        <p>
          In the desktop app, press <strong>Cmd+Shift+A</strong> (Ctrl+Shift+A
          on Windows) from any app to open Spotlight and type a task. On the
          phone, use <strong>Quick add</strong>.
        </p>
        <p>It understands plain language:</p>
        <Terms
          items={[
            { term: "Write report Friday", children: <>Plans it for Friday, with no time.</> },
            { term: "Write report due Friday", children: <>Sets Friday as the deadline instead.</> },
          ]}
        />
        <p className="mt-6">
          You can also name a goal and a time as you type. Anything without a
          goal goes to the Inbox.
        </p>
      </Part>

      <Part number="02" label="Lots of things" title="Brain dump everything at once">
        <p>
          When your head is full, <strong>Brain dump</strong> turns whatever
          you say or paste into tasks. Open it with{" "}
          <strong>Cmd+Shift+D</strong> (Ctrl+Shift+D on Windows).
        </p>
        <Steps
          items={[
            "Talk, and tasks appear as you speak. Mention the goal, a deadline, a time or how long it takes, and correct yourself as you go.",
            <>
              Or choose <strong className="font-medium text-ink">Type instead</strong> to
              paste notes, a Slack thread or a list, or{" "}
              <strong className="font-medium text-ink">Add screenshot</strong> to read an
              image. Then press Turn into tasks.
            </>,
            "Check each task's day, time, length and goal, remove what you don't want, and press Add tasks.",
          ]}
        />
        <Note lead="Try it after a meeting.">
          Paste your notes straight into Brain dump and the action items come
          out as tasks, already filed under the right goal.
        </Note>
      </Part>

      <Part number="03" label="Thoughts" title="Keep a journal">
        <GuideVisual caption="Tasks, memory, and the journal: three ways to keep the coach informed.">
          <StayUpToDateVisual />
        </GuideVisual>
        <p>
          The <strong>Journal</strong> is for what doesn&apos;t fit a task:
          what happened, what you decided, how it felt. Your coach reads it, so
          it&apos;s also the easiest way to give it context.
        </p>
        <ul>
          <li>
            Press <strong>J</strong> to add an entry with text and photos.
          </li>
          <li>
            In the desktop app, <strong>Cmd+Shift+J</strong> adds one from any
            app, even when Superfocus is in the background.
          </li>
          <li>
            The journal also collects reflections from your Coach syncs and
            focus sessions, and reports from your coach.
          </li>
          <li>
            Open the full page (Cmd+J) for filters, search and a month picker.
          </li>
        </ul>
        <p>
          Already keep a journal elsewhere? <strong>Import entries</strong> in
          the Journal&apos;s menu brings in Day One, Notion, Obsidian and other
          apps, or Markdown files. <strong>Export as Markdown</strong> takes
          everything out again.
        </p>
      </Part>

      <Part number="04" label="Moving in" title="Bring your existing tasks">
        <p>
          Coming from another app? <strong>Settings → Import tasks</strong>{" "}
          brings in Todoist, Google Tasks or a CSV file. You can also ask your
          coach to import from pasted notes or a screenshot.
        </p>
        <p>
          Notes on tasks, goals and blocks can hold images too: paste or drop
          them in, or type / and pick Image.
        </p>
      </Part>
    </EpisodeShell>
  );
}
