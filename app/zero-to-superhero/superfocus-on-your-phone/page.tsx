import type { Metadata } from "next";
import { EpisodeShell, Note, Part, Terms } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("superfocus-on-your-phone");
const lede =
  "Set things up on your computer, then carry them with you. The iPhone and Android apps are for checking in, capturing, focusing and blocking distractions on the go.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function SuperfocusOnYourPhone() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          The phone app is a companion, not a replacement. Planning a season
          and kicking off your coaching happen on your computer. Once
          that&apos;s done, your phone keeps you connected to the plan wherever
          you are.
        </p>
        <p>
          Sign in with the same account you use on the web or desktop app.
          Plans can&apos;t be bought or changed in the phone app.
        </p>
      </div>

      <Part number="01" label="Getting around" title="Five tabs">
        <Terms
          items={[
            {
              term: "Calendar",
              children: <>Day, 3 Days, Week and Month views. Tap a block to see or edit it.</>,
            },
            { term: "My tasks", children: <>Your tasks by goal and support area, with filters.</> },
            { term: "Coach", children: <>Chat with your coach and run your Coach syncs.</> },
            { term: "Journal", children: <>Your notes, with photos and voice.</> },
            {
              term: "Stats",
              children: (
                <>
                  Your coach read, focused time, focus score, focus quality and
                  where your time went, for Today, Week, Month or the Season.
                </>
              ),
            },
          ]}
        />
        <p className="mt-6">
          If you use Stack (episode 12), it gets its own row under the all-day
          row. Press and hold a task to change the order.
        </p>
      </Part>

      <Part number="02" label="On the go" title="Capture and check in">
        <ul>
          <li>
            Add a <strong>New task</strong>, with the same plain-language dates
            as on desktop.
          </li>
          <li>
            <strong>Brain dump</strong> by talking, typing, or adding a photo or
            screenshot. Your coach turns it into tasks.
          </li>
          <li>
            <strong>Talk to your coach</strong> with the microphone, or tap + to
            send a photo.
          </li>
          <li>
            <strong>Run your Coach sync</strong> from your phone: open its block
            on the calendar and press Start. You can also move or resize the
            block there.
          </li>
        </ul>
      </Part>

      <Part number="03" label="Focus" title="Focus sessions and app blocking">
        <p>
          Open a block or task and press <strong>Start Focus</strong>. On
          iPhone, the timer also shows on your lock screen as a Live Activity,
          so you can check it without unlocking.
        </p>
        <p>
          To block distracting apps while you focus, open{" "}
          <strong>Settings → App blocking</strong>, turn it on and pick the
          apps to block or allow. Blocking runs only during an active focus
          session.
        </p>
        <ul>
          <li>On iPhone, you pick apps in Apple&apos;s Screen Time picker.</li>
          <li>
            On Android, Superfocus asks for a few permissions, like
            Accessibility and Display over other apps, so it can see which app
            is open and cover it.
          </li>
        </ul>
        <Note lead="Using Distraction Blocking?">
          If you&apos;ve turned on the Distraction Blocking extension, app
          blocking moves under Settings → Extensions and follows your presets
          (episode 11).
        </Note>
      </Part>

      <Part number="04" label="Home screen" title="Widgets">
        <p>Add Superfocus widgets to your home screen:</p>
        <Terms
          items={[
            { term: "Schedule", children: <>What&apos;s coming up today.</> },
            { term: "Progress today", children: <>How much of today&apos;s plan you&apos;ve done.</> },
            {
              term: "Habit",
              children: <>One habit with its week ring, a check for today and a Focus button.</>,
            },
            { term: "Habit grid", children: <>Every habit by weekday, or the whole month on the large size.</> },
            {
              term: "Quick actions",
              children: <>Add a task, write a note or talk to your coach in one tap. iPhone only.</>,
            },
          ]}
        />
      </Part>

      <Part number="05" label="Stay on time" title="Notifications">
        <p>
          The phone app reminds you before blocks start, like{" "}
          <em>&ldquo;Starts in 2 min. Tap to focus.&rdquo;</em>, and tapping a
          notification takes you straight to the block, your Coach sync or a
          new report. Turn them on or off in <strong>Settings → Notifications</strong>.
        </p>
      </Part>

      <Part number="06" label="Know the split" title="What stays on your computer">
        <p>A few things are set up on the web or desktop app:</p>
        <ul>
          <li>Planning a season and kicking off your coaching.</li>
          <li>Connecting calendars.</li>
          <li>Turning on extensions in Toolkit.</li>
          <li>Blocking websites (Chrome extension) and desktop apps.</li>
          <li>Buying or changing your plan.</li>
        </ul>
        <Note lead="On Android?">
          Everything here works the same, except there&apos;s no Quick actions
          widget and no lock screen Live Activity.
        </Note>
      </Part>
    </EpisodeShell>
  );
}
