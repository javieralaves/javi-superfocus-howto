export const courseTitle = "From Zero to Superhero with Superfocus";
export const coursePath = "/zero-to-superhero";

export type Level = {
  number: number;
  name: string;
  summary: string;
};

export type Episode = {
  number: number;
  slug: string;
  title: string;
  level: number;
  minutes: number;
  summary: string;
  /** Written and published. Episodes without a page show as coming soon. */
  published: boolean;
};

export const levels: Level[] = [
  {
    number: 0,
    name: "Zero",
    summary: "From a new account to a planned season and your first coach read.",
  },
  {
    number: 1,
    name: "Daily driver",
    summary: "The loop you run every day: plan, protect time, focus, capture and check in.",
  },
  {
    number: 2,
    name: "Everywhere",
    summary: "What the desktop app and your phone add once you're set up.",
  },
  {
    number: 3,
    name: "Power-ups",
    summary: "Optional extensions you turn on when they help.",
  },
  {
    number: 4,
    name: "Superhero",
    summary: "Hand your coach real work, bring Superfocus into other AI tools, and close the season.",
  },
];

export const episodes: Episode[] = [
  {
    number: 1,
    slug: "how-superfocus-works",
    title: "How Superfocus works",
    level: 0,
    minutes: 4,
    summary: "Seasons, goals, tasks, blocks and the coach, and how they fit together.",
    published: true,
  },
  {
    number: 2,
    slug: "plan-your-first-season",
    title: "Plan your first season",
    level: 0,
    minutes: 5,
    summary: "Turn everything on your mind into a season plan you've committed to.",
    published: true,
  },
  {
    number: 3,
    slug: "kick-off-your-coaching",
    title: "Kick off your coaching",
    level: 0,
    minutes: 5,
    summary: "The product tour, the coaching kickoff, and your first coach read.",
    published: true,
  },
  {
    number: 4,
    slug: "tasks-on-your-calendar",
    title: "Tasks that land on your calendar",
    level: 1,
    minutes: 5,
    summary: "Turn goals into tasks, give them time, and protect time for what matters.",
    published: false,
  },
  {
    number: 5,
    slug: "connect-your-calendars",
    title: "Connect your calendars",
    level: 1,
    minutes: 4,
    summary: "Bring meetings in and send blocks out without leaking private details.",
    published: false,
  },
  {
    number: 6,
    slug: "focus-sessions",
    title: "Focus sessions",
    level: 1,
    minutes: 4,
    summary: "Start, run and finish a session, and what your focus score measures.",
    published: false,
  },
  {
    number: 7,
    slug: "capture-everything",
    title: "Capture everything",
    level: 1,
    minutes: 4,
    summary: "Quick add, Brain dump and the journal.",
    published: false,
  },
  {
    number: 8,
    slug: "working-with-your-coach",
    title: "Working with your coach",
    level: 1,
    minutes: 6,
    summary: "Coach syncs, the coach read, next steps and the chat.",
    published: false,
  },
  {
    number: 9,
    slug: "desktop-superpowers",
    title: "Desktop superpowers",
    level: 2,
    minutes: 5,
    summary: "Shortcuts from any app, the floating timer, reminders and Reality Tracking.",
    published: false,
  },
  {
    number: 10,
    slug: "superfocus-on-your-phone",
    title: "Superfocus on your phone",
    level: 2,
    minutes: 5,
    summary: "Widgets, focus on the go, and what stays on your computer.",
    published: false,
  },
  {
    number: 11,
    slug: "guard-your-attention",
    title: "Guard your attention",
    level: 3,
    minutes: 6,
    summary: "Distraction Blocking, Top Thing and Attention Budget on every device.",
    published: false,
  },
  {
    number: 12,
    slug: "stack",
    title: "Stack",
    level: 3,
    minutes: 3,
    summary: "Plan tasks for a day and let Superfocus fit them into free time.",
    published: false,
  },
  {
    number: 13,
    slug: "habits-and-energy",
    title: "Habits and energy",
    level: 3,
    minutes: 3,
    summary: "Track habits, rate your blocks, and unlock energy insights.",
    published: false,
  },
  {
    number: 14,
    slug: "meetings-and-writing-coach",
    title: "Meetings Coach, Writing Coach and coaching loops",
    level: 3,
    minutes: 6,
    summary: "Get coached on how you show up in meetings and messages.",
    published: false,
  },
  {
    number: 15,
    slug: "loops-and-connectors",
    title: "Loops and Connectors",
    level: 4,
    minutes: 6,
    summary: "Have your coach run routines for you, using your other apps.",
    published: false,
  },
  {
    number: 16,
    slug: "superfocus-in-your-ai-assistant",
    title: "Superfocus in your AI assistant",
    level: 4,
    minutes: 4,
    summary: "Connect Superfocus to Claude, ChatGPT or your own scripts.",
    published: false,
  },
  {
    number: 17,
    slug: "season-wrap",
    title: "Season Wrap and your next season",
    level: 4,
    minutes: 4,
    summary: "Close a season well and start the next one stronger.",
    published: false,
  },
];

export function episodeHref(episode: Episode) {
  return `${coursePath}/${episode.slug}`;
}

export function getEpisode(slug: string) {
  const episode = episodes.find((e) => e.slug === slug);
  if (!episode) throw new Error(`Unknown episode: ${slug}`);
  return episode;
}

export function getLevel(number: number) {
  const level = levels.find((l) => l.number === number);
  if (!level) throw new Error(`Unknown level: ${number}`);
  return level;
}

export function pad(n: number) {
  return String(n).padStart(2, "0");
}
