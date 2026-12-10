"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarPlus, Check, CheckSquare, ChevronDown, Loader2, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { UNASSIGNED_COLORS, blockColors } from "@/components/illustrations/color";
import { GOALS, formatHour, type GoalId } from "@/components/illustrations/data";
import { CoachIcon } from "@/components/illustrations/icons";
import {
  BUTTON_OUTLINE,
  BUTTON_PRIMARY,
  BUTTON_SM,
  GoalIconBadge,
  PRESS,
  TaskCheckbox,
} from "@/components/illustrations/primitives";
import { EASE_OUT, Rise, Stage } from "@/components/illustrations/stage";
import { Badge, Bubble, ChatCard, CoachText, Message } from "./coach-chat";
import { Panel, Scene, useAutoStep, useAutopilot } from "./kit";

/**
 * The daily sync as it runs today: a coach chat. Tick off finished blocks,
 * say how each goal went in one card, accept the blocks the coach proposes
 * for tomorrow, then the sync saves and a new coach read is written.
 */

type Phase = "tick" | "rate" | "plan" | "done";
const ORDER: Array<Phase> = ["tick", "rate", "plan", "done"];

const RATINGS = ["A massive amount of progress", "Solid progress", "Mixed progress", "Little progress"];

const START = 8;
const END = 16;
const HOUR = 30;

interface DayBlock {
  id: string;
  title: string;
  goal: GoalId;
  start: number;
  end: number;
}

const TODAY: Array<DayBlock> = [
  { id: "t1", title: "Script episode 2", goal: "youtube", start: 9, end: 10.5 },
  { id: "t2", title: "Reply to beta testers", goal: "ship", start: 13, end: 14 },
  { id: "t3", title: "Review pricing page", goal: "ship", start: 14, end: 15 },
];
const TOMORROW: Array<DayBlock> = [
  { id: "p1", title: "Edit intro footage", goal: "youtube", start: 9, end: 10.5 },
  { id: "p2", title: "Review pricing page", goal: "ship", start: 13, end: 14 },
];
const PROTECTED: Array<{ goal: GoalId; start: number; end: number }> = [
  { goal: "youtube", start: 9, end: 11 },
  { goal: "ship", start: 13, end: 15 },
];
const MEETINGS = [{ title: "Team sync", start: 11.5, end: 12 }];
const RATED: Array<GoalId> = ["youtube", "ship"];

function span(b: { start: number; end: number }) {
  const f = (h: number) => formatHour(h).replace(":00", "").replace(" ", "").toLowerCase();
  return `${f(b.start)}–${f(b.end)}`;
}

function DayColumn({
  day,
  ticked,
  ghost = false,
}: {
  day: "today" | "tomorrow";
  ticked: Record<string, boolean>;
  ghost?: boolean;
}) {
  const hours = Array.from({ length: END - START }, (_, i) => START + i);
  const blocks = day === "today" ? TODAY : TOMORROW;
  return (
    <div className="relative flex pt-1.5" style={{ height: (END - START) * HOUR + 8 }}>
      <div className="w-8 shrink-0">
        {hours.map((h, i) => (
          <div key={h} className="relative" style={{ height: HOUR }}>
            {i > 0 && (
              <span className="absolute -top-[7px] right-1.5 text-[9px] text-muted-foreground">
                {formatHour(h).replace(":00", "")}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="relative flex-1 pr-1.5">
        {hours.map((h, i) => (
          <div key={h} className={i ? "border-t border-border-subtle" : ""} style={{ height: HOUR }} />
        ))}
        {day === "tomorrow" &&
          PROTECTED.map((p) => (
            <div
              key={p.goal}
              className="absolute inset-x-0 rounded-[7px]"
              style={{
                top: (p.start - START) * HOUR + 1,
                height: (p.end - p.start) * HOUR - 2,
                border: `1px dashed ${GOALS[p.goal].color}`,
                backgroundColor: `color-mix(in srgb, ${GOALS[p.goal].color} 8%, transparent)`,
              }}
            />
          ))}
        {MEETINGS.map((m) => (
          <div
            key={m.title}
            className="absolute inset-x-0 rounded-[6px] px-1.5 text-[9px] font-medium leading-[14px]"
            style={{
              top: (m.start - START) * HOUR + 1,
              height: (m.end - m.start) * HOUR - 2,
              background: UNASSIGNED_COLORS.fill,
              color: UNASSIGNED_COLORS.text,
              boxShadow: `inset 0 0 0 1px ${UNASSIGNED_COLORS.line}`,
            }}
          >
            {m.title}
          </div>
        ))}
        <AnimatePresence>
          {blocks
            .filter((b) => day === "today" || ticked[b.id])
            .map((b) => {
              const colors = blockColors(GOALS[b.goal].color);
              const done = day === "today" && ticked[b.id];
              return (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: EASE_OUT }}
                  className="absolute inset-x-[3px] flex items-start gap-1 overflow-hidden rounded-[5px] px-1.5 py-0.5 text-[9px] font-medium leading-3 transition-[background-color,box-shadow] duration-300"
                  style={{
                    top: (b.start - START) * HOUR + 3,
                    height: (b.end - b.start) * HOUR - 6,
                    backgroundColor: ghost ? "var(--coach-surface)" : colors.fill,
                    boxShadow: ghost ? "inset 0 0 0 1px var(--coach)" : undefined,
                    color: colors.text,
                  }}
                >
                  <span className="min-w-0 flex-1 truncate">{b.title}</span>
                  {done && <Check className="mt-px size-2.5 shrink-0" strokeWidth={3} />}
                </motion.div>
              );
            })}
        </AnimatePresence>
      </div>
    </div>
  );
}

function DailySyncScene() {
  const { active, takeOver, still } = useAutopilot();
  const [phase, setPhase] = useState<Phase>(still ? "done" : "tick");
  const [ticked, setTicked] = useState<Record<string, boolean>>(still ? { t1: true, t2: true } : {});
  const [ratings, setRatings] = useState<Array<string | null>>(still ? [RATINGS[1], RATINGS[2]] : [null, null]);
  const [decision, setDecision] = useState<"accepted" | "rejected" | null>(still ? "accepted" : null);
  // After the plan: the coach asks if you're done, you say so, the sync saves.
  const [closing, setClosing] = useState(still ? 3 : 0);
  const saved = closing >= 3;

  const at = ORDER.indexOf(phase);
  const tick = (id: string) => setTicked((t) => ({ ...t, [id]: !t[id] }));
  const rate = (row: number, value?: string) =>
    setRatings((r) =>
      r.map((current, i) =>
        i === row ? (value ?? RATINGS[(RATINGS.indexOf(current ?? RATINGS[3]) + 1) % RATINGS.length]) : current,
      ),
    );
  const decide = (d: "accepted" | "rejected") => {
    setDecision(d);
    setPhase("done");
  };

  useAutoStep(active && phase === "tick", 1000, () => tick("t1"));
  useAutoStep(active && phase === "tick", 1700, () => tick("t2"));
  useAutoStep(active && phase === "tick", 2700, () => setPhase("rate"));
  useAutoStep(active && phase === "rate", 1500, () => rate(0, RATINGS[1]));
  useAutoStep(active && phase === "rate", 2200, () => rate(1, RATINGS[2]));
  useAutoStep(active && phase === "rate", 3100, () => setPhase("plan"));
  useAutoStep(active && phase === "plan", 2200, () => decide("accepted"));

  useEffect(() => {
    if (phase !== "done" || closing >= 3) return;
    const t = window.setTimeout(() => setClosing((c) => c + 1), [900, 700, 1300][closing]);
    return () => window.clearTimeout(t);
  }, [phase, closing]);

  const doneCount = TODAY.filter((b) => ticked[b.id]).length;
  const showTomorrow = at >= 2;

  return (
    <Scene onInteract={takeOver}>
      <Rise delay={0.05} y={14} className="absolute bottom-[20px] left-[20px] top-[20px] w-[376px]">
        <Panel className="flex h-full flex-col overflow-hidden">
          <div className="flex h-10 shrink-0 items-center gap-1.5 border-b border-border px-4 type-body font-medium text-foreground">
            <CoachIcon className="size-3.5 text-coach-brand" />
            Daily sync
          </div>
          <div className="flex min-h-0 flex-1 flex-col justify-end gap-3 overflow-hidden px-3 pb-3 [mask-image:linear-gradient(to_bottom,transparent,black_44px)]">
            <Message>
              <ChatCard
                icon={<CheckSquare className="size-3" />}
                eyebrow="Over to you"
                badge={
                  at > 0 ? (
                    <Badge tone="success">Done</Badge>
                  ) : (
                    <Badge tone={doneCount === TODAY.length ? "success" : "neutral"}>
                      {doneCount === TODAY.length ? "All done" : `${doneCount} of ${TODAY.length} done`}
                    </Badge>
                  )
                }
                title={
                  at === 0
                    ? "Tick off the blocks you finished since our last sync so I review what really happened."
                    : undefined
                }
                footer={
                  at === 0 && (
                    <div className="flex gap-2">
                      <button type="button" tabIndex={-1} className={cn(BUTTON_SM, BUTTON_OUTLINE, "flex-1 cursor-pointer")}>
                        I need a hand
                      </button>
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => setPhase("rate")}
                        className={cn(BUTTON_SM, BUTTON_PRIMARY, "flex-1 cursor-pointer")}
                      >
                        I&apos;m done
                      </button>
                    </div>
                  )
                }
              >
                {at === 0 ? (
                  <div className="divide-y divide-border-subtle rounded-lg border border-border px-2.5 py-0.5">
                    {TODAY.map((b) => (
                      <div key={b.id} className="flex items-center gap-2 py-1.5">
                        <TaskCheckbox checked={!!ticked[b.id]} onToggle={() => tick(b.id)} />
                        <span className="min-w-0 flex-1 truncate type-body text-foreground">{b.title}</span>
                        <span className="type-caption tabular-nums text-muted-foreground">{span(b)}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="type-body text-muted-foreground">
                    {TODAY.filter((b) => ticked[b.id])
                      .map((b) => b.title)
                      .join(", ") || "Nothing ticked off"}
                  </p>
                )}
              </ChatCard>
            </Message>

            {at >= 1 && (
              <Message>
                <CoachText heading="Today">
                  You finished {doneCount === 2 ? "two" : doneCount} of three blocks and focused for 2h 40m. Before we
                  plan tomorrow:
                </CoachText>
              </Message>
            )}

            {at >= 1 && (
              <Message>
                <ChatCard
                  icon={<MessageCircle className="size-3" />}
                  eyebrow={at > 1 ? "Your answers" : "A few questions"}
                  footer={
                    at === 1 && (
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => setPhase("plan")}
                        className={cn(BUTTON_SM, BUTTON_PRIMARY, "w-full cursor-pointer", !ratings.every(Boolean) && "opacity-40")}
                      >
                        Send answers
                      </button>
                    )
                  }
                >
                  <p className="type-body font-medium text-foreground">How did each goal go today?</p>
                  <div className="grid grid-cols-[minmax(0,1fr)_max-content] items-center gap-x-3 gap-y-1.5">
                    {RATED.map((id, i) => (
                      <div key={id} className="contents">
                        <span className="flex min-w-0 items-center gap-1.5 type-body text-foreground">
                          <GoalIconBadge goal={GOALS[id]} />
                          <span className="truncate">{GOALS[id].short}</span>
                        </span>
                        {at === 1 ? (
                          <button
                            type="button"
                            tabIndex={-1}
                            onClick={() => rate(i)}
                            className={cn(
                              "flex h-7 w-[168px] cursor-pointer items-center justify-between gap-1 rounded-md border border-border bg-surface-1 px-2 type-body",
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
                </ChatCard>
              </Message>
            )}

            {at >= 2 && (
              <Message>
                <CoachText>A good day on the channel. Here&apos;s tomorrow, inside the time you protected:</CoachText>
              </Message>
            )}

            {at >= 2 && (
              <Message>
                <div className="flex flex-col gap-2.5 rounded-xl border border-border bg-card p-3">
                  <div className="flex items-center gap-2">
                    <span className="flex size-5 items-center justify-center rounded-md bg-surface-2 text-foreground">
                      <CalendarPlus className="size-3" />
                    </span>
                    <span className="type-body font-medium text-foreground">Schedule blocks</span>
                  </div>
                  <div className="flex flex-col gap-1 rounded-lg border border-border px-2.5 py-1.5">
                    {TOMORROW.map((b) => (
                      <div key={b.id} className="flex items-baseline gap-2">
                        <span className="min-w-0 flex-1 truncate type-body text-foreground">{b.title}</span>
                        <span className="type-body tabular-nums text-muted-foreground">Thu {span(b)}</span>
                      </div>
                    ))}
                  </div>
                  {decision ? (
                    <p
                      className={cn(
                        "type-body font-medium",
                        decision === "accepted" ? "text-success-strong" : "text-muted-foreground",
                      )}
                    >
                      {decision === "accepted" ? "Applied" : "Rejected"}
                    </p>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => decide("accepted")}
                        className={cn(BUTTON_SM, BUTTON_PRIMARY, "flex-1 cursor-pointer")}
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => decide("rejected")}
                        className={cn(BUTTON_SM, BUTTON_OUTLINE, "flex-1 cursor-pointer")}
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </Message>
            )}

            {at >= 3 && (
              <Message>
                <CoachText>{decision === "rejected" ? "No problem, plan it your way." : "Tomorrow's set."} Are we done for today?</CoachText>
              </Message>
            )}

            {at >= 3 && closing >= 1 && (
              <Message>
                <Bubble>That&apos;s all for today</Bubble>
              </Message>
            )}

            {at >= 3 && closing >= 2 && (
              <Message>
                <ChatCard
                  icon={<CoachIcon className="size-3" />}
                  eyebrow="Daily sync"
                  badge={saved ? <Badge tone="success">Saved</Badge> : undefined}
                  title={
                    saved ? (
                      "I’m writing your new coach read now."
                    ) : (
                      <span className="flex items-center gap-1.5 font-normal text-muted-foreground">
                        <Loader2 className="size-3.5 animate-spin" />
                        Saving your sync…
                      </span>
                    )
                  }
                  footer={
                    saved && (
                      <button type="button" tabIndex={-1} className={cn(BUTTON_SM, BUTTON_PRIMARY, "w-full cursor-pointer")}>
                        Open coach read
                      </button>
                    )
                  }
                />
              </Message>
            )}
          </div>
        </Panel>
      </Rise>

      <Rise delay={0.15} y={14} className="absolute right-[20px] top-[20px] w-[212px]">
        <div className="overflow-hidden rounded-xl border border-sidebar-border bg-calendar-grid shadow-module">
          <div className="border-b border-border px-3 py-2 type-caption font-medium text-muted-foreground">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={showTomorrow ? "thu" : "wed"}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="block"
              >
                {showTomorrow ? "Tomorrow · Thu 15" : "Today · Wed 14"}
              </motion.span>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={showTomorrow ? "thu" : "wed"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <DayColumn
                day={showTomorrow ? "tomorrow" : "today"}
                ticked={showTomorrow ? (decision === "rejected" ? {} : { p1: true, p2: true }) : ticked}
                ghost={showTomorrow && decision === null}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </Rise>
    </Scene>
  );
}

export function DailySyncVisual() {
  return (
    <Stage
      width={640}
      height={460}
      label="The Superfocus daily sync in the coach chat: tick off the blocks you finished, say how each goal went, accept the blocks the coach proposes for tomorrow, and the sync saves while your new coach read is written."
    >
      <DailySyncScene />
    </Stage>
  );
}
