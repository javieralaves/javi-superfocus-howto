import type { Metadata } from "next";
import Link from "next/link";
import { EpisodeShell, Note, Part, Steps, linkClass } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("plan-your-first-season");
const lede =
  "Season planning turns everything on your mind into a few goals and a commitment you sign. Here's each step, and how to get the most from it.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function PlanYourFirstSeason() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          The first time you open Superfocus, it walks you through planning
          your first season. It takes about ten minutes, and you can leave and
          come back: <strong>Resume planning</strong> at the top right picks up
          where you stopped.
        </p>
        <p>
          You may also see a short introduction and choose your plan along the
          way. This episode covers the planning itself.
        </p>
      </div>

      <Part number="01" label="Length" title="Choose how long your season is">
        <p>
          The first question is{" "}
          <strong>How long should your first season be?</strong> Pick{" "}
          <strong>12 weeks</strong>, <strong>4 weeks</strong> or{" "}
          <strong>Set your own</strong>.
        </p>
        <p>
          12 weeks is the default for a reason: it&apos;s long enough to finish
          something meaningful and short enough that the end stays in sight. A
          4-week season is a good trial run if you&apos;d rather start small.
        </p>
        <Note lead="Planning a second season?">
          You&apos;ll first mark which goals you completed, then keep what
          you&apos;re still working toward and archive the rest.
        </Note>
      </Part>

      <Part number="02" label="Imagine" title="Describe where you want to be">
        <p>
          Next comes the most important question:{" "}
          <em>
            &ldquo;Imagine it&apos;s [the last day of your season]. What would
            you like to have achieved or experienced by then?&rdquo;
          </em>
        </p>
        <p>Type or talk. A few tips that make the difference:</p>
        <ul>
          <li>
            <strong>Be messy.</strong> It doesn&apos;t need to be well
            formulated. The more you share, the sharper the goals it suggests.
          </li>
          <li>
            <strong>Include your whole life,</strong> not just work. Health,
            family and side projects compete for the same hours.
          </li>
          <li>
            <strong>Say what&apos;s hard right now.</strong> What you keep
            putting off is often what most deserves a goal.
          </li>
        </ul>
      </Part>

      <Part number="03" label="Sharpen" title="Answer a few follow-up questions">
        <p>
          Superfocus reads what you wrote and asks a handful of{" "}
          <strong>Follow up questions</strong> to fill the gaps. Short answers
          are fine. They help it turn a direction into a goal you can actually
          make progress on.
        </p>
      </Part>

      <Part number="04" label="Review" title="Shape your plan">
        <p>
          <strong>Your plan for this season</strong> shows the goals it drafted.
          This is your plan, not the AI&apos;s, so edit it until it feels right:
        </p>
        <Steps
          items={[
            "Rename any goal so it sounds like you.",
            <>
              Check which goals are <strong className="font-medium text-ink">Core</strong>{" "}
              (essential) and which are{" "}
              <strong className="font-medium text-ink">Secondary</strong> (nice to
              achieve).
            </>,
            <>
              Use <strong className="font-medium text-ink">Add goal</strong> and{" "}
              <strong className="font-medium text-ink">Add support area</strong> for
              anything missing.
            </>,
            <>
              Prefer to talk it through? <strong className="font-medium text-ink">Adjust</strong>{" "}
              opens a chat that changes your goals as you speak.
            </>,
          ]}
        />
        <Note lead="Fewer is better.">
          Aim for a list short enough that it changes what you do next week.
          Ongoing responsibilities usually belong in a support area, not a goal.
        </Note>
      </Part>

      <Part number="05" label="Commit" title="Sign your commitment">
        <p>
          The last step is <strong>A commitment to yourself</strong>: a short
          manifesto written from your plan. Edit it until it feels true, then
          sign it. It&apos;s kept as a timestamped note for your future self.
        </p>
        <p>
          Nothing here is locked in. You can change your season&apos;s dates
          and manifesto later in{" "}
          <strong>Settings → General → Season</strong>.
        </p>
        <p>
          If Superfocus suggests downloading the desktop app, it&apos;s worth
          it. Episode 9 covers what it adds.
        </p>
        <p>
          Want more on deciding what deserves to be a goal? I wrote a longer
          piece on{" "}
          <Link href="/plan-your-season" className={linkClass}>
            how I plan my season
          </Link>
          , with examples and a prompt you can use with ChatGPT or Claude.
        </p>
      </Part>
    </EpisodeShell>
  );
}
