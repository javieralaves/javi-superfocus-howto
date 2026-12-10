import type { Metadata } from "next";
import { EpisodeShell, Note, Part, Steps, Terms } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("guard-your-attention");
const lede =
  "Three extensions that protect your attention: Distraction Blocking keeps distractions closed when it matters, Top Thing makes one task the priority, and Attention Budget caps the apps that pull you away.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function GuardYourAttention() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          Planning time for your goals only works if you can use that time.
          These three extensions work on your computer and your phone, and your
          coach sees how they go, so it can help you adjust.
        </p>
        <Note lead="All three are in beta.">
          Turn each one on under <strong>Toolkit → Extensions</strong>. Expect
          them to keep changing as we learn from how people use them.
        </Note>
      </div>

      <Part number="01" label="Before you start" title="What each device needs">
        <Terms
          items={[
            {
              term: "Websites",
              children: <>The Superfocus Chrome extension, from Toolkit → Integrations.</>,
            },
            {
              term: "Desktop apps",
              children: <>The desktop app on Mac or Windows.</>,
            },
            { term: "Phone apps", children: <>The Superfocus app on iPhone or Android.</> },
          ]}
        />
        <p className="mt-6">
          While one of these extensions is on, it gets a button at the top
          right of the web app, with a green dot whenever it&apos;s keeping
          something closed. Click it to see where it stands.
        </p>
      </Part>

      <Part number="02" label="Distraction Blocking" title="Keep distractions closed when it matters">
        <p>
          Distraction Blocking closes distracting websites and apps during
          protected time, focus sessions and sleep. It works with{" "}
          <strong>presets</strong>: named lists of websites, desktop apps and
          phone apps that are either blocked (<strong>Blocklist</strong>) or
          the only ones allowed (<strong>Allowlist</strong>).
        </p>
        <p>In each preset you choose:</p>
        <ul>
          <li>
            <strong>Locks for:</strong> which goals it covers, or All goals.
          </li>
          <li>
            <strong>Locks during:</strong> Protected time, Focus sessions or
            both.
          </li>
        </ul>
        <p>
          A goal can use a different preset, or Don&apos;t lock, from its menu.
          So can a single block or focus session. Under General,{" "}
          <strong>Sleep</strong> picks the preset that runs from wind-down to
          wake-up.
        </p>
        <h3>When you hit a lock</h3>
        <ul>
          <li>
            <strong>Unlock for 5 minutes</strong> asks no questions and locks
            again on its own.
          </li>
          <li>
            Unlocking until the end asks you to tell your coach why. Your coach
            sees every unlock and brings it up in your syncs.
          </li>
          <li>
            <strong>Hold to unlock</strong> adds a press-and-hold of a few
            seconds first, just long enough to change your mind.
          </li>
        </ul>
        <p>
          A focus session&apos;s lock has no unlock: pause or end the session
          instead.
        </p>
      </Part>

      <Part number="03" label="Top Thing" title="One thing a day, done first">
        <p>
          <strong>Top Thing</strong> asks you to pick one task or block a day
          as the thing that matters most. Optionally, it keeps a Distraction
          Blocking preset locked from midnight until it&apos;s done.
        </p>
        <Steps
          items={[
            "Set it in your Coach sync, right after you plan ahead. Or right-click any task or block and choose Top thing → Set as top thing.",
            "Work on it. It's marked on the calendar and in your task list.",
            <>
              Finish it with <strong className="font-medium text-ink">Mark done</strong>,
              or by checking off the task. Superfocus asks{" "}
              <em>What did you get done?</em> Tell your coach in a line, with
              photos if you like.
            </>,
          ]}
        />
        <p className="mt-6">
          Worked on it but not finished? Choose{" "}
          <strong>Done for today, keep task open</strong>. The day still
          counts, and anything locked opens again. Not done by midnight counts
          as a missed day.
        </p>
      </Part>

      <Part number="04" label="Attention Budget" title="A daily limit for the apps that pull you away">
        <p>
          <strong>Attention Budget</strong> gives the apps and sites you pick a
          daily allowance. Add a budget, choose what shares its time, and set
          the minutes and the days.
        </p>
        <ul>
          <li>
            You get a heads-up 5 minutes before time runs out. Then the apps
            close until midnight.
          </li>
          <li>
            Need more? Take <strong>5 more minutes</strong>, or tell your coach
            what came up and open it for the rest of the day.
          </li>
          <li>
            Each device keeps its own count, except Chrome and the desktop app,
            which share one.
          </li>
          <li>
            Want different limits on weekdays and weekends? Make two budgets.
          </li>
        </ul>
      </Part>

      <Part number="05" label="If something sticks" title="Force unlock">
        <p>
          If something stays locked by mistake, each extension&apos;s page has{" "}
          <strong>Force unlock</strong> under Troubleshooting. It reopens
          everything on that device, and your next lock starts as usual.
        </p>
        <Note lead="Start small.">
          Pick one extension, not all three. Distraction Blocking for your
          protected time is a good first step. Add the others once it feels
          normal.
        </Note>
      </Part>
    </EpisodeShell>
  );
}
