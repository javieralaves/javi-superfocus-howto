import type { Metadata } from "next";
import { EpisodeShell, Note, Part, Terms } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("habits-and-energy");
const lede =
  "Habits track what you keep doing. Energy ratings show which work lifts you and which wears you down. Together they show your coach how you work best.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function HabitsAndEnergy() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          Goals are about getting somewhere. Some of what matters is simply
          showing up: a run, writing every morning, an evening without
          screens. And not all hours are equal. Some work leaves you buzzing,
          some leaves you flat. This episode covers both.
        </p>
      </div>

      <Part number="01" label="Habits" title="Turn a repeating task into a habit">
        <p>
          A <strong>habit</strong> is a repeating task you want to keep doing.
          Make one in either of two ways:
        </p>
        <ul>
          <li>
            Set its type to <strong>Habit</strong> in the task&apos;s details.
          </li>
          <li>
            Right-click a block and choose <strong>Convert to</strong>.
          </li>
        </ul>
        <p>
          A habit can repeat at a set time, or on its days with no time at all.
        </p>
      </Part>

      <Part number="02" label="Tracking" title="See how you're keeping up">
        <p>
          Open a habit&apos;s block to find <strong>Habit tracking</strong>,
          with its consistency over the last 7 or 30 days. Each day shows as one
          of four states:
        </p>
        <Terms
          items={[
            { term: "Did it", children: <>You did it that day.</> },
            { term: "Didn't", children: <>It was planned and didn&apos;t happen.</> },
            { term: "Planned", children: <>It&apos;s coming up.</> },
            { term: "Not planned", children: <>It wasn&apos;t meant to happen that day.</> },
          ]}
        />
        <p className="mt-6">
          The Coach page shows every habit for the season with its consistency.
          On your phone, the <strong>Habit</strong> and{" "}
          <strong>Habit grid</strong> widgets (episode 10) keep them on your
          home screen.
        </p>
      </Part>

      <Part number="03" label="Energy" title="Rate how your blocks felt">
        <p>
          Once a block is done, mark it <strong>Energizing</strong> or{" "}
          <strong>Draining</strong>. There are four places to do it:
        </p>
        <ul>
          <li>The Energy row in the block&apos;s details.</li>
          <li>Right-click the block → Energy.</li>
          <li>
            <strong>How did it feel?</strong> at the end of a focus session
            (episode 6).
          </li>
          <li>
            The energy step of your Coach sync. Hover a block and press{" "}
            <strong>E</strong>, <strong>D</strong> or <strong>N</strong> for
            energizing, draining or neutral.
          </li>
        </ul>
      </Part>

      <Part number="04" label="Insights" title="Unlock your energy insights">
        <p>
          After you&apos;ve rated 10 blocks, the Energy section on the Coach
          page offers <strong>Unlock your insights</strong>. It shows:
        </p>
        <ul>
          <li>
            <strong>Gives you energy:</strong> the kinds of work that lift you.
          </li>
          <li>
            <strong>Drains your energy:</strong> the ones that wear you down.
          </li>
          <li>
            <strong>Your patterns:</strong> what your coach notices across
            everything you&apos;ve rated.
          </li>
        </ul>
        <p>
          The pencil in that section lets you change past ratings.
        </p>
        <Note lead="Put it to work.">
          Ask your coach to plan draining work next to something energizing,
          or to keep your best hours for what matters most.
        </Note>
      </Part>
    </EpisodeShell>
  );
}
