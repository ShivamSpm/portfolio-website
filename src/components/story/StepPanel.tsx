"use client";

import * as m from "motion/react-m";
import { storyUi } from "@/content/home";
import type { Story, StoryStep, StepHighlight } from "@/content/types";
import { Chip } from "@/components/ui/Badge";
import { CountUp } from "@/components/impact/CountUp";
import { ease, instant } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

const pad = (n: number) => String(n).padStart(2, "0");

function Highlight({ h }: { h: StepHighlight }) {
  const reduced = useReducedMotion();
  switch (h.type) {
    case "metrics":
      return (
        <div className="flex flex-wrap gap-x-10 gap-y-4">
          {h.items.map((item) => (
            <div key={item.label}>
              <CountUp
                value={item.value}
                className="block font-display text-[clamp(44px,5vw,64px)] leading-none tracking-[-0.03em] text-accent tabular-nums"
              />
              <p className="label-mono mt-2 text-muted">{item.label}</p>
            </div>
          ))}
        </div>
      );
    case "chip":
      return (
        <p className="label-mono inline-flex rounded-full bg-accent-soft px-3 py-1.5 text-accent">
          {h.text}
        </p>
      );
    case "transition":
      return (
        <p className="font-display text-[28px] leading-tight text-ink">
          <span className="text-muted line-through decoration-1">{h.from}</span>
          <span aria-hidden className="px-3 text-accent">
            →
          </span>
          <span className="text-accent">{h.to}</span>
        </p>
      );
    case "bar":
      return (
        <div>
          <p className="label-mono text-muted">{h.label}</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2">
            <m.div
              className="h-full origin-left bg-accent"
              initial={{ scaleX: h.from / 100 }}
              animate={{ scaleX: h.to / 100 }}
              transition={reduced ? instant : { duration: 1.2, ease, delay: 0.3 }}
            />
          </div>
          <p className="mt-2 font-mono text-[13px] text-muted">
            {h.from}
            {h.unit} →{" "}
            <span className="text-accent">
              {h.to}
              {h.unit}
            </span>
          </p>
        </div>
      );
    case "cards":
      return (
        <ul className="grid gap-3">
          {h.items.map((c) => (
            <li key={c.title} className="rounded-[10px] border border-line p-4">
              <p className="label-mono text-ink">{c.title}</p>
              <p className="mt-1 text-[15px] leading-relaxed text-muted">{c.body}</p>
            </li>
          ))}
        </ul>
      );
    case "list":
      return (
        <div>
          <p className="label-mono text-muted">{h.title}</p>
          <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-muted">
            {h.items.map((item) => (
              <li
                key={item}
                className="relative pl-4 before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-2 before:bg-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      );
    case "photos":
      // Shown on the diagram canvas (PhotoStrip), not in the text column.
      return null;
  }
}

/** The words a step shows in the pop-up: its lead and bullets, or its full body. */
export function shortText(step: StoryStep) {
  return step.lead ? [step.lead, ...(step.points ?? [])].join(" ") : step.body;
}

// Right-hand column: counter, headline, bullets (or body), highlights, the stack on
// "What I did", and the way into the full story.
export function StepPanel({
  story,
  step,
  index,
  count,
  headingAs: Heading,
  fullStory,
}: {
  story: Story;
  step: StoryStep;
  index: number;
  count: number;
  /** One level below the story title: h2 on the full page, h3 in the dialog. */
  headingAs: "h2" | "h3";
  /** The "Read the full story" control. */
  fullStory?: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  // In the short format, reference lists (test plans, settings) live in the full story.
  const highlights = step.lead
    ? step.highlights?.filter((h) => h.type !== "list")
    : step.highlights;
  return (
    <m.div
      key={step.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduced ? instant : { duration: 0.35, ease }}
    >
      {/* Short live region: announces the step change, not the whole body. */}
      <div aria-live="polite" aria-atomic="true">
        <p className="label-mono text-muted">
          {pad(index + 1)} / {pad(count)} — {storyUi.stepLabels[step.id]}
        </p>
        <Heading className="mt-3 font-display text-[26px] leading-tight text-ink">
          {step.lead ?? step.heading}
        </Heading>
      </div>
      {step.lead ? (
        step.points && (
          <ul className="mt-5 space-y-2.5 text-[17px] leading-snug text-muted">
            {step.points.map((point) => (
              <li
                key={point}
                className="relative pl-5 before:absolute before:top-[0.65em] before:left-0 before:size-1.5 before:rounded-full before:bg-accent"
              >
                {point}
              </li>
            ))}
          </ul>
        )
      ) : (
        <p className="mt-4 text-[17px] leading-relaxed text-muted">{step.body}</p>
      )}

      {highlights && highlights.length > 0 && (
        <div className="mt-7 space-y-6">
          {highlights.map((h, i) => (
            <Highlight key={i} h={h} />
          ))}
        </div>
      )}

      {step.id === "approach" && (
        <div className="mt-7">
          <p className="label-mono text-muted">{storyUi.stackLabel}</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {story.stack.map((s) => (
              <li key={s}>
                <Chip>{s}</Chip>
              </li>
            ))}
          </ul>
        </div>
      )}

      {fullStory && <div className="mt-7">{fullStory}</div>}
    </m.div>
  );
}
