import type { Metadata } from "next";
import { GuideVisual } from "@/components/visuals/guide-visual";
import { ProtectTimeVisual } from "@/components/visuals/protect-time";
import { EpisodeShell, Note, Part, Steps, Terms } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("tasks-on-your-calendar");
const lede =
  "Goals become tasks, tasks get a day, and the important ones get real time on your calendar. Here's how each step works.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function TasksOnYourCalendar() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          A task list tells you what to do. A calendar tells you when you can
          do it. Superfocus keeps the two together, so the work that matters
          gets a real place in your week instead of drifting from one list to
          the next.
        </p>
      </div>

      <Part number="01" label="Where tasks live" title="Every task belongs somewhere">
        <ul>
          <li>
            <strong>Inside a goal.</strong> Click a goal in the left rail to
            open it next to the calendar, with its Notes and Tasks.
          </li>
          <li>
            <strong>In the Tasks panel.</strong> Tasks in the left rail lists
            everything across all your goals and support areas.
          </li>
          <li>
            <strong>In the Inbox.</strong> Anything without a goal yet lands
            here. It&apos;s fine to leave things in the Inbox until you know
            where they belong.
          </li>
        </ul>
        <p>
          Display settings at the top of a goal (the sliders icon) filters its
          tasks: All tasks, Planned, Unplanned or Completed.
        </p>
      </Part>

      <Part number="02" label="Task details" title="Day, time, deadline: three different decisions">
        <p>Open a task to see its details. The fields that matter most:</p>
        <Terms
          items={[
            { term: "Day", children: <>The day you mean to do it. No time needed.</> },
            { term: "Time", children: <>A clock time on that day, when you know it.</> },
            { term: "Deadline", children: <>When it has to be finished. Only set one when there&apos;s a real due date.</> },
            { term: "Repeat", children: <>Makes it repeat, with or without a time.</> },
          ]}
        />
        <p className="mt-6">
          Tasks can also have <strong>subtasks</strong> and an estimate of how
          long they&apos;ll take. A task with a day but no time sits in the
          all-day row at the top of that day. Drag it there to move it to
          another day.
        </p>
        <Note lead="A useful habit.">
          Decide the day first and leave the time open until the day gets
          close. You&apos;ll replan far less.
        </Note>
      </Part>

      <Part number="03" label="Give it time" title="Drag tasks onto the calendar">
        <p>
          Drag a task from its goal onto the calendar and it gets a{" "}
          <strong>block</strong>: real time for that piece of work. One task
          can have several blocks, for example three one-hour sessions over a
          week.
        </p>
        <ul>
          <li>Marking a block done completes that session.</li>
          <li>Marking the last open block done completes the task too.</li>
          <li>
            Completing a task keeps the sessions you already started and
            removes the upcoming ones.
          </li>
        </ul>
        <p>
          Shift-click or Cmd-click to select several blocks, then drag them
          together, or right-click for Mark as done, a goal change or Delete.
        </p>
      </Part>

      <Part number="04" label="Structure" title="Break goals into milestones">
        <p>
          <strong>Milestones</strong> are checkpoints inside a goal, each with
          an optional target date. Use <strong>Add milestone</strong> in a
          goal, then link tasks to it from their details.
        </p>
        <p>
          Milestones show with a diamond and have no checkbox. Right-click one
          to Complete it. Some people also use milestones to group the work for
          a project inside a bigger goal.
        </p>
      </Part>

      <Part number="05" label="Protect time" title="Reserve time for your goals">
        <GuideVisual caption="Drag a goal onto the week to protect time for it. Choose All weeks or This week, then Save.">
          <ProtectTimeVisual />
        </GuideVisual>
        <p>
          <strong>Protected time</strong> reserves a window on your calendar
          for a goal, before you know exactly which tasks go in it. It&apos;s
          how you make sure important work gets time, even in a busy week.
        </p>
        <Steps
          items={[
            <>
              Click the <strong className="font-medium text-ink">Protected time</strong> button
              (the leaf) in the week header and choose Edit, or drag a goal
              onto the calendar.
            </>,
            "Draw windows for This week or All weeks.",
            "When the time comes, drag that goal's tasks into the window.",
          ]}
        />
        <p className="mt-6">
          Protected time can cover one goal, several, or none. It can&apos;t
          be marked done and doesn&apos;t count toward your focus score; it
          just holds the space.
        </p>
        <Note lead="Need a hand?">
          Ask your coach to walk you through it. It can point at the
          calendar and show you how to drag a task or protect time, step by
          step.
        </Note>
      </Part>

      <Part number="06" label="Faster" title="Shortcuts worth learning">
        <ul>
          <li>
            <strong>D, W and M</strong> switch to day, week and month view.
          </li>
          <li>
            <strong>T</strong> jumps to today.
          </li>
          <li>
            <strong>Cmd+Z</strong> undoes your last action (Ctrl+Z on
            Windows).
          </li>
          <li>
            <strong>?</strong> shows every shortcut, and lets you change them.
          </li>
        </ul>
      </Part>
    </EpisodeShell>
  );
}
