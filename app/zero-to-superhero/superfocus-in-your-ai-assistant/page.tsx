import type { Metadata } from "next";
import Link from "next/link";
import { EpisodeShell, Note, Part, Steps, linkClass } from "../_components/episode";
import { courseTitle, getEpisode } from "../_content/episodes";

const episode = getEpisode("superfocus-in-your-ai-assistant");
const lede =
  "Connect Superfocus to Claude, ChatGPT and other assistants, so they can see your goals and calendar and help you plan. Or build your own tools with the API.";

export const metadata: Metadata = {
  title: `${episode.title} · ${courseTitle}`,
  description: lede,
};

export default function SuperfocusInYourAiAssistant() {
  return (
    <EpisodeShell episode={episode} lede={lede}>
      <div className="prose-guide pb-12">
        <p>
          Much of your work happens in an AI assistant: thinking through a
          project, reading notes, drafting. Connecting Superfocus means that
          assistant knows what you&apos;re working toward and when you have
          time, and can turn a conversation into a plan.
        </p>
      </div>

      <Part number="01" label="Connect" title="Add Superfocus to your assistant">
        <p>
          Superfocus works with Claude, ChatGPT, Gemini, Grok and code tools.{" "}
          <strong>Toolkit → Integrations → MCP</strong> shows the steps for
          each one.
        </p>
        <Steps
          items={[
            <>
              In Claude, open Superfocus in the Claude directory and click{" "}
              <strong className="font-medium text-ink">Connect</strong>. Other
              assistants follow the steps on the MCP page.
            </>,
            <>
              Turn on <strong className="font-medium text-ink">Can edit</strong>{" "}
              if you want the assistant to change your calendar, tasks and
              goals. Leave it off for read-only.
            </>,
            "Start asking.",
          ]}
        />
      </Part>

      <Part number="02" label="Use it" title="What to ask">
        <ul>
          <li>
            <strong>&ldquo;What&apos;s on my plate today?&rdquo;</strong> Your
            day, your tasks and where they fit your goals.
          </li>
          <li>
            <strong>&ldquo;How am I doing on my season goals?&rdquo;</strong>{" "}
            It reads the same coach read you see in the app.
          </li>
          <li>
            <strong>&ldquo;Turn these meeting notes into tasks.&rdquo;</strong>{" "}
            Paste your notes and it files the tasks under the right goals.
          </li>
          <li>
            <strong>&ldquo;Find time for this before Friday.&rdquo;</strong>{" "}
            With Can edit on, it can put a block on your calendar.
          </li>
        </ul>
        <Note lead="Review before you keep.">
          An assistant with Can edit changes your plan for real. Ask it to
          show you the changes first, then say go.
        </Note>
        <p>
          For a longer walkthrough of how I bring projects, notes and
          decisions into Superfocus, with a ready-to-use prompt, see{" "}
          <Link href="/ai-assisted-planning" className={linkClass}>
            AI-assisted planning
          </Link>
          .
        </p>
      </Part>

      <Part number="03" label="Build" title="Your own tools with the API">
        <p>
          Scripts and code tools can use an <strong>API key</strong> instead of
          signing in.
        </p>
        <ul>
          <li>
            Create one in <strong>Toolkit → Integrations → API</strong> on the
            web.
          </li>
          <li>
            A key can read your goals, tasks, calendar, focus and reviews. Turn
            on Can edit to let it change your plan too.
          </li>
          <li>
            The key is shown once, so copy it right away. Delete it in the same
            place to revoke it.
          </li>
          <li>
            Every route, with an example for each, is documented at{" "}
            <a
              href="https://superfocus.me/api"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              superfocus.me/api
            </a>
            .
          </li>
        </ul>
      </Part>
    </EpisodeShell>
  );
}
