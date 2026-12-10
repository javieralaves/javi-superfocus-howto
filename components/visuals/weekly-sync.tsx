"use client";

import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { GOALS, type GoalId } from "@/components/illustrations/data";
import { CoachIcon, MilestonesIcon } from "@/components/illustrations/icons";
import {
  BUTTON_OUTLINE,
  BUTTON_PRIMARY,
  BUTTON_SM,
  GoalChip,
  GoalIconBadge,
  PRESS,
  Pill,
} from "@/components/illustrations/primitives";
import { EASE_OUT, Rise, Stage } from "@/components/illustrations/stage";
import { ChatCard, CoachText, Message } from "./coach-chat";
import { Panel, Scene, useAutoStep, useAutopilot, useTypewriter } from "./kit";

/**
 * The weekly sync as it runs today: a coach chat. One card asks how each goal
 * went, what would make the coming week a success and what's coming up, then
 * the coach proposes milestone changes you accept or reject.
 */

type Phase = "ask" | "propose" | "decided";

const RATINGS = ["A massive amount of progress", "Solid progress", "Mixed progress", "Little progress"];
const RATED: Array<GoalId> = ["youtube", "ship"];
const SUCCESS = "Publish the first episode, and keep the long runs on Saturdays.";
const GOAL = GOALS.youtube;

const WEEKLY = [
  { id: "w1", title: "Film episode 1", pill: "Oct 18" },
  { id: "w2", title: "Publish episode 1", pill: "Oct 25" },
  { id: "w3", title: "Publish episode 2", pill: "Nov 1" },
  { id: "w4", title: "Publish episode 3", pill: "Nov 8" },
];

function WeeklySyncScene() {
  const { active, takeOver, still } = useAutopilot();
  const [phase, setPhase] = useState<Phase>(still ? "decided" : "ask");
  const [ratings, setRatings] = useState<Array<string | null>>(still ? [RATINGS[1], RATINGS[2]] : [null, null]);
  const [draft, setDraft] = useState("");
  const [accepted, setAccepted] = useState(true);
  const { typed, done } = useTypewriter(SUCCESS, active && phase === "ask" && ratings.every(Boolean), 28);
  const answer = still ? SUCCESS : active ? typed : draft;

  const rate = (row: number, value?: string) =>
    setRatings((r) =>
      r.map((current, i) =>
        i === row ? (value ?? RATINGS[(RATINGS.indexOf(current ?? RATINGS[3]) + 1) % RATINGS.length]) : current,
      ),
    );
  const decide = (yes: boolean) => {
    setAccepted(yes);
    setPhase("decided");
  };

  useAutoStep(active && phase === "ask", 1400, () => rate(0, RATINGS[1]));
  useAutoStep(active && phase === "ask", 2000, () => rate(1, RATINGS[2]));
  useAutoStep(active && phase === "ask" && done, 700, () => setPhase("propose"));
  useAutoStep(active && phase === "propose", 3400, () => decide(true));

  const showGhosts = phase === "propose";
  const showKept = phase === "decided" && accepted;

  return (
    <Scene onInteract={takeOver}>
      <Rise delay={0.05} y={14} className="absolute bottom-[20px] left-[20px] top-[20px] w-[348px]">
        <Panel className="flex h-full flex-col overflow-hidden">
          <div className="flex h-10 shrink-0 items-center gap-1.5 border-b border-border px-4 type-body font-medium text-foreground">
            <CoachIcon className="size-3.5 text-coach-brand" />
            Weekly sync
          </div>
          <div className="flex min-h-0 flex-1 flex-col justify-end gap-3 overflow-hidden px-3 pb-3 [mask-image:linear-gradient(to_bottom,transparent,black_44px)]">
            <Message>
              <CoachText heading="This week">
                You put 7 hours into the channel and filmed most of episode 1. Ship v2 lost two afternoons to
                calls. A few questions before we plan next week:
              </CoachText>
            </Message>

            <Message>
              <ChatCard
                icon={<MessageCircle className="size-3" />}
                eyebrow={phase === "ask" ? "A few questions" : "Your answers"}
                footer={
                  phase === "ask" && (
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => setPhase("propose")}
                      className={cn(BUTTON_SM, BUTTON_PRIMARY, "w-full cursor-pointer")}
                    >
                      Send answers
                    </button>
                  )
                }
              >
                <p className="type-body font-medium text-foreground">How did each goal go this week?</p>
                <div className="grid grid-cols-[minmax(0,1fr)_max-content] items-center gap-x-3 gap-y-1.5">
                  {RATED.map((id, i) => (
                    <div key={id} className="contents">
                      <span className="flex min-w-0 items-center gap-1.5 type-body text-foreground">
                        <GoalIconBadge goal={GOALS[id]} />
                        <span className="truncate">{GOALS[id].short}</span>
                      </span>
                      {phase === "ask" ? (
                        <button
                          type="button"
                          tabIndex={-1}
                          onClick={() => rate(i)}
                          className={cn(
                            "flex h-7 w-[156px] cursor-pointer items-center justify-between gap-1 rounded-md border border-border bg-surface-1 px-2 type-body",
                            PRESS,
                            ratings[i] ? "text-foreground" : "text-muted-foreground",
                          )}
                        >
                          <span className="truncate">{ratings[i] ?? "Choose one"}</span>
                          <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
                        </button>
                      ) : (
                        <span className="type-body text-muted-foreground">{ratings[i] ?? "No answer"}</span>
                      )}
                    </div>
                  ))}
                </div>
                <p className="type-body font-medium text-foreground">What would make the coming week a success?</p>
                {phase === "ask" ? (
                  <textarea
                    tabIndex={-1}
                    rows={2}
                    value={answer}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="Write a few words…"
                    className="w-full resize-none rounded-lg border border-border bg-surface-1 px-2.5 py-1.5 type-body text-foreground outline-none placeholder:text-muted-foreground"
                  />
                ) : (
                  <p className="type-body text-muted-foreground">{answer || SUCCESS}</p>
                )}
                {phase === "ask" && (
                  <p className="type-body font-medium text-foreground">
                    Anything coming up that isn&apos;t on your calendar yet?{" "}
                    <span className="font-normal text-muted-foreground">Optional</span>
                  </p>
                )}
              </ChatCard>
            </Message>

            {phase !== "ask" && (
              <Message>
                <CoachText>
                  &ldquo;{GOAL.title}&rdquo; is a big outcome for one season. Weekly milestones would give each week
                  a clear target:
                </CoachText>
              </Message>
            )}

            {phase !== "ask" && (
              <Message>
                <div className="flex flex-col gap-2.5 rounded-xl border border-border bg-card p-3">
                  <div className="flex items-center gap-2.5">
                    <GoalChip goal={GOAL} />
                    <span className="min-w-0">
                      <span className="block type-body font-medium leading-4 text-foreground">Milestones</span>
                      <span className="block truncate type-body leading-4" style={{ color: GOAL.color }}>
                        {GOAL.title}
                      </span>
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 rounded-lg border border-border px-2.5 py-1.5">
                    {WEEKLY.map((w) => (
                      <div key={w.id} className="flex items-baseline gap-2">
                        <span className="min-w-0 flex-1 truncate type-body text-foreground">{w.title}</span>
                        <span className="type-body tabular-nums text-muted-foreground">{w.pill}</span>
                      </div>
                    ))}
                  </div>
                  {phase === "decided" ? (
                    <p className={cn("type-body font-medium", accepted ? "text-success-strong" : "text-muted-foreground")}>
                      {accepted ? "Applied" : "Rejected"}
                    </p>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => decide(true)}
                        className={cn(BUTTON_SM, BUTTON_PRIMARY, "flex-1 cursor-pointer")}
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => decide(false)}
                        className={cn(BUTTON_SM, BUTTON_OUTLINE, "flex-1 cursor-pointer")}
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </Message>
            )}

            {phase === "decided" && (
              <Message>
                <CoachText>
                  {accepted ? "Done." : "Fair enough, we'll keep the one milestone."} Want help planning the week ahead?
                </CoachText>
              </Message>
            )}
          </div>
        </Panel>
      </Rise>

      <Rise delay={0.2} y={14} className="absolute right-[20px] top-[20px] w-[240px]">
        <Panel className="p-4">
          <div className="flex items-center gap-2.5">
            <GoalChip goal={GOAL} />
            <span className="min-w-0">
              <span className="block type-body font-semibold leading-4 text-foreground">{GOAL.short}</span>
              <span className="block type-caption text-muted-foreground">Season goal · 12 weeks</span>
            </span>
          </div>
          <p className="mb-1 mt-4 type-caption font-medium text-muted-foreground">Milestones</p>
          <div className="flex h-8 items-center gap-2 rounded-md">
            <MilestonesIcon className="size-4 shrink-0" style={{ color: GOAL.color }} />
            <span className="min-w-0 flex-1 truncate type-body font-medium text-foreground">Publish first 3 videos</span>
            <Pill>Nov 8</Pill>
          </div>
          <AnimatePresence>
            {(showGhosts || showKept) &&
              WEEKLY.map((w, i) => (
                <motion.div
                  key={w.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 32 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: still ? 0 : 0.3, ease: EASE_OUT, delay: still ? 0 : i * 0.08 }}
                  className="overflow-hidden"
                >
                  <div
                    className={cn(
                      "ml-2 mt-1 flex h-7 items-center gap-2 rounded-md px-2 transition-[outline-color,background-color] duration-300",
                      showGhosts ? "sf-ghost" : "bg-transparent",
                    )}
                    style={
                      {
                        "--ghost-line": "var(--coach)",
                        "--ghost-bg": "var(--coach-surface)",
                      } as CSSProperties
                    }
                  >
                    <MilestonesIcon className="size-3.5 shrink-0" style={{ color: GOAL.color }} />
                    <span className="min-w-0 flex-1 truncate type-body text-foreground/85">{w.title}</span>
                    <Pill>{w.pill}</Pill>
                  </div>
                </motion.div>
              ))}
          </AnimatePresence>
        </Panel>
      </Rise>
    </Scene>
  );
}

export function WeeklySyncVisual() {
  return (
    <Stage
      width={640}
      height={436}
      label="The Superfocus weekly sync in the coach chat: one card asks how each goal went and what would make the coming week a success, then the coach proposes weekly milestones for a season goal that you accept or reject."
    >
      <WeeklySyncScene />
    </Stage>
  );
}
