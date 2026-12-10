"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/components/illustrations/stage";

/* Pieces of the coach chat shared by the daily and weekly sync scenes. */

/** The frame every coach chat card shares: icon, eyebrow, badge, title. */
export function ChatCard({
  icon,
  eyebrow,
  badge,
  title,
  children,
  footer,
}: {
  icon: ReactNode;
  eyebrow: string;
  badge?: ReactNode;
  title?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2.5 rounded-xl border border-border bg-card p-3">
      <div className="flex items-center gap-2">
        <span className="flex size-5 items-center justify-center rounded-md bg-coach-surface text-coach-brand">{icon}</span>
        <span className="flex-1 type-caption font-medium uppercase tracking-wide text-muted-foreground">{eyebrow}</span>
        {badge}
      </div>
      {title && <p className="type-body font-medium text-foreground">{title}</p>}
      {children}
      {footer}
    </div>
  );
}

export function Badge({ tone, children }: { tone: "neutral" | "success"; children: ReactNode }) {
  return (
    <span
      className={cn(
        "rounded-full px-1.5 py-0.5 text-[10px] font-semibold tabular-nums",
        tone === "success" ? "bg-success-surface text-success-strong" : "bg-surface-2 text-muted-foreground",
      )}
    >
      {children}
    </span>
  );
}

export function CoachText({ heading, children }: { heading?: string; children: ReactNode }) {
  return (
    <div className="px-1 type-body text-foreground/85">
      {heading && <p className="mb-0.5 font-semibold text-foreground">{heading}</p>}
      <p>{children}</p>
    </div>
  );
}

export function Bubble({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end">
      <p className="max-w-[80%] rounded-xl bg-surface-2 px-3 py-1.5 type-body text-foreground">{children}</p>
    </div>
  );
}

export function Message({ children }: { children: ReactNode }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
