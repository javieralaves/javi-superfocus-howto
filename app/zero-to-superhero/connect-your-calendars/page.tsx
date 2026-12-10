import type { Metadata } from "next";
import Link from "next/link";
import { ConnectCalendarsVisual } from "@/components/visuals/connect-calendars";
import { GuideVisual } from "@/components/visuals/guide-visual";
import { EpisodeShell, Note, Part, Terms, linkClass } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("connect-your-calendars");
const lede =
  "Bring your meetings in so your plan is realistic, and send your blocks out so others see when you're busy, without sharing more than you want.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function ConnectYourCalendars() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          A plan that ignores your meetings isn&apos;t a plan. Connecting your
          calendars lets Superfocus see the time you actually have, and lets
          the people you work with see the time you&apos;ve set aside.
        </p>
      </div>

      <Part number="01" label="Connect" title="Add your calendars">
        <GuideVisual caption="Connect a calendar and your existing commitments fill in the day.">
          <ConnectCalendarsVisual />
        </GuideVisual>
        <p>
          Calendars live in <strong>Toolkit → Integrations → Calendar</strong>,
          not in Settings. You can connect several accounts:
        </p>
        <Terms
          items={[
            { term: "Google, Outlook", children: <>Sign in with your account.</> },
            {
              term: "Apple iCloud",
              children: <>Uses your Apple ID and an app-specific password.</>,
            },
            {
              term: "Any other",
              children: <>Add it as an ICS link. These are read-only.</>,
            },
          ]}
        />
        <Note lead="Work calendar blocked by your company?">
          The Calendar page shows <strong>Can&apos;t connect your work calendar?</strong>{" "}
          with two options: copy a message asking your IT admin to approve
          Superfocus, or add the calendar by iCal link instead.
        </Note>
      </Part>

      <Part number="02" label="In and out" title="Decide what comes in and what goes out">
        <p>Importing and exporting are two separate settings on each account:</p>
        <ul>
          <li>
            <strong>Calendars to sync</strong> controls what comes in: which of
            that account&apos;s calendars Superfocus can see.
          </li>
          <li>
            <strong>Show Superfocus blocks on your calendar</strong> controls
            what goes out, and to which calendar.
          </li>
        </ul>
        <p>
          The first account you connect sends your blocks out by default.
          Accounts you add later start with it off, so you choose where your
          plan shows up.
        </p>
      </Part>

      <Part number="03" label="Privacy" title="Control what others see">
        <p>
          When your blocks appear on a shared work calendar, you decide how
          much they reveal:
        </p>
        <ul>
          <li>
            <strong>Event title:</strong> the block&apos;s own title, the goal
            name, &ldquo;Blocked via Superfocus&rdquo;, or your own text.
          </li>
          <li>
            <strong>Availability:</strong> Busy, or Free to leave the time open
            for scheduling tools. Set it for the whole calendar, one goal or one
            block.
          </li>
          <li>
            <strong>Goals shared:</strong> only blocks for the goals you pick
            are sent. Keep personal goals off your work calendar.
          </li>
        </ul>
        <p>
          For a single block, right-click it and open{" "}
          <strong>Calendar sync → Remove from calendar sync</strong>.
        </p>
      </Part>

      <Part number="04" label="Tidy" title="Let Superfocus file your events">
        <p>
          With <strong>Assign goals automatically</strong> on (Settings →
          General), new tasks, events and imports are filed under a goal or
          support area when one clearly fits. When you correct it, Superfocus
          remembers your choice for events with the same title.
        </p>
        <p>
          Events you declined aren&apos;t imported. For an event you&apos;d
          rather not see, Calendar sync → <strong>Remove locally</strong> hides
          it in Superfocus only.
        </p>
      </Part>

      <Part number="05" label="If something looks off" title="Keeping sync healthy">
        <ul>
          <li>
            <strong>Sync now</strong> in Toolkit → Integrations pulls changes
            right away.
          </li>
          <li>
            If an account shows <strong>Sync stopped, reconnect needed</strong>,
            press Reconnect.
          </li>
          <li>
            Deleted a Superfocus event in your calendar app? It stays off that
            calendar until you change the block&apos;s time in Superfocus. For a
            permanent opt-out, use Remove from calendar sync.
          </li>
        </ul>
        <p>
          For more questions and answers, see my page on{" "}
          <Link href="/calendar-sync" className={linkClass}>
            connecting your calendars
          </Link>
          .
        </p>
      </Part>
    </EpisodeShell>
  );
}
