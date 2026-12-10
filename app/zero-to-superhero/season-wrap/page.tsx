import type { Metadata } from "next";
import { EpisodeShell, Note, Part, Steps, Terms } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("season-wrap");
const lede =
  "A season ends with a look back at what you did, and then you plan the next one. Here's how to close a season well and start the next one stronger.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function SeasonWrap() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          Twelve weeks goes fast. The end of a season is the moment to step
          back: see where your time really went, notice what worked, and decide
          what the next season is for. Superfocus makes that a ritual, not a
          chore.
        </p>
      </div>

      <Part number="01" label="Look back" title="Your season wrap">
        <p>
          When the season ends, choose <strong>Start new season</strong> in the
          account menu. It opens your <strong>season wrap</strong>: a short
          story of your season, one card at a time. Depending on what you did,
          you&apos;ll see:
        </p>
        <Terms
          items={[
            { term: "Deep work", children: <>Your total focused time, in hours of undivided attention.</> },
            { term: "Goals", children: <>Where your time went, goal by goal.</> },
            { term: "Top blocks", children: <>What you kept coming back to.</> },
            { term: "Peak hours", children: <>When you do your best work: mornings, afternoons or evenings.</> },
            { term: "Tasks", children: <>How much you got done.</> },
            { term: "Highlight", children: <>A moment from your season worth remembering.</> },
            { term: "Streak", children: <>How many days you showed up, and your weekly streak.</> },
          ]}
        />
        <p className="mt-6">
          It ends with a takeaway for the next season. Use the arrow keys to
          move between cards.
        </p>
      </Part>

      <Part number="02" label="Reflect" title="Before you plan, take stock">
        <p>
          The wrap shows what happened. A few minutes of reflection turns it
          into something you can use:
        </p>
        <ul>
          <li>
            Open the <strong>Coach page</strong> for the season&apos;s last
            coach read, your habits and your energy insights.
          </li>
          <li>
            Ask your coach <strong>&ldquo;Give me a report on my season&rdquo;</strong>{" "}
            for what worked, what slipped and what to do next.
          </li>
          <li>
            Write a journal entry: what you&apos;re proud of, and what
            you&apos;d do differently.
          </li>
        </ul>
      </Part>

      <Part number="03" label="Look ahead" title="Plan your next season">
        <p>
          After the wrap, season planning starts again, just like your first
          one (episode 2), with a few differences:
        </p>
        <Steps
          items={[
            "Choose how long the season will be: 12 weeks, 4 weeks or your own end date.",
            "Decide which goals to keep and which to archive. Unfinished isn't failed; some goals deserve another season.",
            "Say what you want to have achieved by the end, answer a few follow-up questions, and review your plan.",
            "Sign a new commitment to yourself.",
          ]}
        />
        <Note lead="Left planning halfway?">
          <strong>Resume planning</strong> at the top right of the app picks
          it up where you stopped.
        </Note>
      </Part>

      <Part number="04" label="Other ways to reset" title="Ending early, or starting over">
        <ul>
          <li>
            <strong>Restart season</strong> (Settings → General → Season) ends
            the current season early and plans the next one. You choose which
            goals carry over and whether your coach keeps what it knows.
          </li>
          <li>
            Need different dates? Change the season&apos;s dates or your
            commitment in the same place, without restarting.
          </li>
          <li>
            <strong>Start fresh</strong> (Settings → General → Account) wipes
            goals, tasks, planned time, history, journal and coach memory, and
            runs onboarding again. Your login, subscription, calendars and
            settings stay.
          </li>
        </ul>
      </Part>

    </EpisodeShell>
  );
}
