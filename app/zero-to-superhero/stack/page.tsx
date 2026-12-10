import type { Metadata } from "next";
import { EpisodeShell, Note, Part, Steps } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("stack");
const lede =
  "Decide what you'll do today and in what order, and let Superfocus find the time for it. No dragging every task onto the calendar.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function Stack() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          In episode 4 you planned tasks for a day without a time. Normally
          they sit in the all-day row until you drag them onto the calendar.{" "}
          <strong>Stack</strong> puts them in order and fits them into your
          free time for you.
        </p>
      </div>

      <Part number="01" label="Turn it on" title="Your day as an ordered list">
        <p>
          Turn on Stack under <strong>Toolkit → Extensions → Stack</strong>.
          Tasks planned for a day now sit in a <strong>Stack row</strong> at the
          top of that day, in the order you&apos;ll do them.
        </p>
        <p>
          Superfocus then <strong>projects</strong> them into the free time
          around your meetings, using each task&apos;s estimate. They show as
          dashed blocks until you pin one to the calendar.
        </p>
        <ul>
          <li>Reorder the row and the projected times follow.</li>
          <li>
            A task that doesn&apos;t fit before the day ends stays in the row,
            faded, with no place on the calendar. That&apos;s your sign the day
            is too full.
          </li>
          <li>
            A task only goes into protected time for its own goal, or protected
            time with no goal.
          </li>
        </ul>
      </Part>

      <Part number="02" label="Settings" title="Tune where tasks go">
        <p>
          The <strong>Stack</strong> button in the calendar header opens its
          menu:
        </p>
        <ul>
          <li>
            <strong>Project tasks</strong> switches projection on or off. Off
            keeps tasks in the row only.
          </li>
          <li>Where tasks get projected, and the window of the day to use.</li>
        </ul>
      </Part>

      <Part number="03" label="Day to day" title="Working with your Stack">
        <Steps
          items={[
            "Plan tasks for today, in Brain dump, a Coach sync or a task's Day field.",
            "Put them in order in the Stack row.",
            <>
              Hover the next task and press{" "}
              <strong className="font-medium text-ink">F</strong> to start a
              focus session on it.
            </>,
            "Finish a session but keep the task open, and the rest of its estimate comes back to the row.",
          ]}
        />
        <p className="mt-6">
          Drag a task in the calendar header to another day to move it. Drop a
          deadline onto a day&apos;s Stack to plan the task for that day; the
          deadline stays.
        </p>
      </Part>

      <Part number="04" label="On your phone" title="Stack on the go">
        <p>
          On the phone, turn Stack on under{" "}
          <strong>Settings → Extensions → Stack</strong>. It gets its own row
          under the all-day row, with each task&apos;s start time:
        </p>
        <ul>
          <li>Press and hold a task to drag it to a new place in the order.</li>
          <li>
            <strong>Add task</strong> at the end of the row adds one planned for
            that day.
          </li>
          <li>Collapse a busy day to a count with the icon on the left.</li>
        </ul>
        <Note lead="Good fit for…">
          Days full of small tasks, where blocking each one feels like more
          work than doing it. Keep blocks for the deep work that needs a fixed
          time.
        </Note>
      </Part>
    </EpisodeShell>
  );
}
