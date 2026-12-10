import type { Metadata } from "next";
import { EpisodeShell, Note, Part, Steps, Terms } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("loops-and-connectors");
const lede =
  "Loops are things your coach does for you or with you, once or on a schedule. Connectors let those loops read your other apps.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function LoopsAndConnectors() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          Everything so far has been you working with your coach. Loops turn
          that around: your coach does a job on its own, like a brief every
          morning or a review every Friday, and brings you the result.
        </p>
        <Note lead="In beta, and not on every account yet.">
          Loops and connectors are in beta through the end of the year. If you
          don&apos;t see <strong>Loops</strong> in Toolkit, they aren&apos;t
          available on your account yet. The Share feedback button in the beta
          banner tells us what works and what doesn&apos;t.
        </Note>
      </div>

      <Part number="01" label="Get started" title="Find a loop that fits">
        <p>
          Open <strong>Toolkit → Loops</strong> and press <strong>See more</strong>.
          Your own loops come first, under Yours. Below them is a library of
          ready-made loops to try as they are or change to fit, for example:
        </p>
        <Terms
          items={[
            { term: "Morning brief", children: <>Your day ahead, before it starts.</> },
            { term: "Plan my day", children: <>Your coach drafts today&apos;s plan for you to keep or change.</> },
            { term: "Prep for my next meeting", children: <>What you need to know walking in.</> },
            { term: "Week in review", children: <>How the week went and what to carry forward.</> },
            {
              term: "Time blocking",
              children: <>Turns your season goals into milestones, key tasks and protected time.</>,
            },
          ]}
        />
        <p className="mt-6">
          Your coach can also suggest a loop, on a card in the chat or as a
          next step in your coach read. Scheduled loops offer{" "}
          <strong>Add it</strong>; loops you run when you need them offer{" "}
          <strong>Run it</strong>.
        </p>
      </Part>

      <Part number="02" label="Make your own" title="Create a loop">
        <Steps
          items={[
            <>
              Press <strong className="font-medium text-ink">New loop</strong> at
              the top right. A chat with your coach opens.
            </>,
            "Say what you have in mind, or ask your coach to suggest one that fits you.",
            "The loop shows as a card to keep or discard. Under it, your coach offers to run it once so you can see the output first.",
            "Adjust the prompt and run it again until it's right.",
          ]}
        />
        <p className="mt-6">
          To run any loop on the spot, type <strong>/</strong> in the coach
          box. Loops that review a day, week, month or goal answer with a
          report. Turn on <strong>Save to journal</strong> and every run lands
          in your journal (filter Loops).
        </p>
      </Part>

      <Part number="03" label="Connectors" title="Let loops read your other apps">
        <p>
          Connect apps like Gmail, Slack, Notion, Linear or Asana in{" "}
          <strong>Toolkit → Integrations → Connectors for your coach</strong>.
          Your coach can then read them in chats and loops: catch you up on
          Slack, pull action items from email, or check a project before your
          weekly sync.
        </p>
        <Terms
          items={[
            { term: "Read", children: <>The default. Your coach can only look.</> },
            {
              term: "Read and write",
              children: (
                <>
                  Your coach can propose changes, like sending an email or
                  creating a page. Each one waits as a card until you keep it.
                </>
              ),
            },
          ]}
        />
        <Note lead="You stay in charge.">
          Your coach never deletes anything in your apps, and nothing it
          proposes happens until you keep it.
        </Note>
      </Part>
    </EpisodeShell>
  );
}
