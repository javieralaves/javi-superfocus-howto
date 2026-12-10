import type { Metadata } from "next";
import { FlowIllustration } from "@/components/illustrations/flow-illustration";
import { GuideVisual } from "@/components/visuals/guide-visual";
import { EpisodeShell, Note, Part, Terms } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("desktop-superpowers");
const lede =
  "The desktop app does everything the web app does, plus the things a browser tab can't: shortcuts from any app, a timer that floats over your work, reminders, and Reality Tracking.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function DesktopSuperpowers() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          You can run Superfocus entirely in the browser. But most of your
          work happens in other apps, and the desktop app is how Superfocus
          follows you there. Get it for Mac or Windows from{" "}
          <strong>Settings → Download apps</strong>.
        </p>
      </div>

      <Part number="01" label="From anywhere" title="Shortcuts that work in any app">
        <p>
          These work even when Superfocus is in the background. Change any of
          them in <strong>Settings → Desktop app</strong>.
        </p>
        <Terms
          items={[
            { term: "Cmd+Shift+A", children: <>New task, with plain-language dates like &ldquo;Friday&rdquo; or &ldquo;due Friday&rdquo;.</> },
            { term: "Cmd+Shift+J", children: <>New journal entry.</> },
            {
              term: "Ctrl+Cmd+C",
              children: (
                <>
                  Ask your coach. A small coach box opens at the bottom of the
                  screen, over whatever you&apos;re doing. Type or talk.
                </>
              ),
            },
            { term: "Cmd+Shift+F", children: <>Show or hide the floating timer.</> },
            { term: "Cmd+Shift+S", children: <>Bring Superfocus to the front.</> },
          ]}
        />
        <p className="mt-6">
          On Windows, use Ctrl in place of Cmd. Ask your coach is Alt+Shift+C.
        </p>
      </Part>

      <Part number="02" label="While you work" title="The floating timer">
        <GuideVisual caption="The floating timer and Reality Tracking on the Mac.">
          <FlowIllustration />
        </GuideVisual>
        <p>
          When a focus session starts, a <strong>floating timer</strong> sits
          above your other windows, so you can see the time without switching
          back. Shrink it to a small bubble when you want it out of the way.
        </p>
        <p>
          When nothing is running, its <strong>Start next</strong> list offers
          today&apos;s remaining blocks and the tasks planned for today, so
          starting the next thing is one click.
        </p>
      </Part>

      <Part number="03" label="At a glance" title="The menu bar and system tray">
        <p>
          Superfocus also lives in the Mac menu bar, or the system tray on
          Windows. From there you can:
        </p>
        <ul>
          <li>See the current task, and Pause or Finish it.</li>
          <li>
            Choose <strong>Focus on…</strong> to start something new, or pick a{" "}
            <strong>Pomodoro</strong> length.
          </li>
          <li>
            <strong>Add task</strong> without opening the app.
          </li>
          <li>Change block reminders or turn Reality Tracking on and off.</li>
        </ul>
      </Part>

      <Part number="04" label="On time" title="Reminders before blocks start">
        <p>
          Under Settings → Desktop app, <strong>Remind me before blocks start</strong>{" "}
          gives you a small card at the top right <strong>2 min before</strong>{" "}
          a block or <strong>when it starts</strong>. Coach syncs get the same
          reminder.
        </p>
        <p>
          The desktop app also shows a card when your coach has a new meeting
          report for you (episode 14). Turn on <strong>Open at login</strong>{" "}
          so none of this depends on you remembering to open the app.
        </p>
      </Part>

      <Part number="05" label="What really happened" title="Reality Tracking">
        <p>
          <strong>Reality Tracking</strong> is automatic time tracking. Turn it
          on in Toolkit → Extensions, in the desktop app.
        </p>
        <ul>
          <li>
            While it&apos;s on, Superfocus briefly looks at what&apos;s on
            screen and which app or site you&apos;re in, turns it into a short
            summary and deletes the capture. Screenshots are never kept.
          </li>
          <li>
            Password managers, banking and anything on your blocklist are never
            captured; that time shows as Private.
          </li>
          <li>
            On a Mac it needs Screen Recording and Accessibility permissions.
            Windows needs none.
          </li>
        </ul>
        <h3>Plan next to reality</h3>
        <p>
          With Reality Tracking on, the day view splits in two: your plan on
          the left, what actually happened on the right. Hover a planned block
          and click the small arrow between the lanes to log it as done time,
          which is handy for offline work like an in-person meeting.
        </p>
        <p>
          Every focus session also gets a <strong>focus quality</strong>{" "}
          score, showing what you worked on and what pulled you away.
        </p>
        <Note lead="Logging isn't finishing.">
          Logging time in the reality lane only records time. To mark a block
          or task done, use Mark as done or finish a focus session.
        </Note>
      </Part>
    </EpisodeShell>
  );
}
