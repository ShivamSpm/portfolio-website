"use client";

import * as m from "motion/react-m";
import { storyUi } from "@/content/home";
import type { StepId, WaterfallDiagramSpec, WaterfallStage } from "@/content/types";
import { ease, instant } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

// Illustrative split of each stage between its three calls (the caption says so).
// Stage lengths come from the content's `span`, which follows the real numbers.
const WEIGHTS = [150, 130, 170];

const ROW = 26;
const ROW_GAP = 12;
const BARS_H = WEIGHTS.length * ROW + (WEIGHTS.length - 1) * ROW_GAP;
const FIRST_TOP = 56;
const STAGE_GAP = 56;

type Layout = { w: number; labelX: number; x0: number; xMax: number };
const LAYOUTS: Record<"wide" | "narrow", Layout> = {
  wide: { w: 640, labelX: 20, x0: 112, xMax: 612 },
  narrow: { w: 340, labelX: 8, x0: 74, xMax: 330 },
};

const ORDER: StepId[] = ["situation", "challenge", "approach", "result", "learned"];

/**
 * What each stage shows at each step. Situation: the original chain. Challenge: its
 * total. What I did: the improved stages arrive. Result: the final total, earlier
 * stages dimmed. Learned: everything side by side. Keyed by step id, not index.
 */
function stageState(stepId: StepId, i: number, last: number) {
  const at = ORDER.indexOf(stepId);
  return {
    shown: i === 0 || at >= 2,
    dim: (at === 2 && i === 0) || (at === 3 && i < last),
    bracket: (i === 0 && at >= 1) || (i === last && at >= 3),
    // When the improved stages arrive, they arrive one after the other.
    enterDelay: i === 0 ? 0.2 : 0.2 + (i - 1) * 1.1,
  };
}

/** Bar geometry for one stage: sequential bars chain end to end, parallel bars share x0. */
function bars(stage: WaterfallStage, layout: Layout) {
  const full = layout.xMax - layout.x0;
  const width = stage.span * full;
  const sum = WEIGHTS.reduce((a, b) => a + b, 0);
  const max = Math.max(...WEIGHTS);
  let x = layout.x0;
  return WEIGHTS.map((wt) => {
    const w = stage.parallel ? (wt / max) * width : (wt / sum) * width;
    const bar = { x: stage.parallel ? layout.x0 : x, w };
    if (!stage.parallel) x += w;
    return bar;
  });
}

function Chart({
  spec,
  stepId,
  layout,
  className,
}: {
  spec: WaterfallDiagramSpec;
  stepId: StepId;
  layout: Layout;
  className: string;
}) {
  const reduced = useReducedMotion();
  const { w, labelX, x0, xMax } = layout;
  const last = spec.stages.length - 1;
  const top = (i: number) => FIRST_TOP + i * (BARS_H + STAGE_GAP);
  const h = top(last) + BARS_H + 40;
  const rowY = (i: number, r: number) => top(i) + r * (ROW + ROW_GAP);
  const small = { fontSize: 12, dominantBaseline: "middle" as const };
  const t = (d: number) => (reduced ? instant : { duration: 0.35, delay: d });

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={`${spec.alt} ${storyUi.diagramStepLabel}: ${storyUi.stepLabels[stepId]}.`}
      className={`h-auto min-h-0 w-full ${className}`}
    >
      {spec.stages.map((stage, i) => {
        const s = stageState(stepId, i, last);
        const geo = bars(stage, layout);
        const end = Math.max(...geo.map((b) => b.x + b.w));
        const y = top(i);
        const final = i === last;
        const barClass = final ? "fill-accent" : i === 0 ? "fill-muted" : "fill-faint";
        const each = stage.parallel ? 0.6 : i === 0 ? 0.45 : 0.3;
        return (
          <m.g
            key={stage.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: s.shown ? (s.dim ? 0.35 : 1) : 0 }}
            transition={t(s.shown && !s.dim ? s.enterDelay - 0.2 : 0)}
          >
            <text
              x={labelX}
              y={y - 24}
              letterSpacing="0.04em"
              className="fill-ink font-mono"
              {...small}
            >
              {stage.label.toUpperCase()}
            </text>

            {stage.bars.map((name, r) => (
              <g key={`${name}-${r}`}>
                <text
                  x={labelX}
                  y={rowY(i, r) + ROW / 2}
                  className="fill-muted font-mono"
                  {...small}
                >
                  {name}
                </text>
                <m.rect
                  x={geo[r].x}
                  y={rowY(i, r)}
                  width={geo[r].w}
                  height={ROW}
                  rx={4}
                  className={barClass}
                  style={{ originX: 0, transformBox: "fill-box" }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: s.shown ? 1 : 0 }}
                  transition={
                    reduced
                      ? instant
                      : {
                          duration: each,
                          ease: stage.parallel ? ease : "linear",
                          // Sequential calls start when the previous one ends.
                          delay: s.enterDelay + (stage.parallel ? 0 : r * each),
                        }
                  }
                />
              </g>
            ))}

            {stage.total && (
              <m.g
                initial={{ opacity: 0 }}
                animate={{ opacity: s.bracket ? 1 : 0 }}
                transition={reduced ? instant : { duration: 0.5, ease, delay: 0.15 }}
              >
                <path
                  d={`M${x0} ${y - 6}V${y - 12}H${end}V${y - 6}`}
                  fill="none"
                  strokeWidth={1.5}
                  className={final ? "stroke-accent" : "stroke-muted"}
                />
                {/* Totals sit right-aligned on each stage's label row, like a column. */}
                <text
                  x={xMax}
                  y={y - 24}
                  textAnchor="end"
                  className={`font-mono font-medium ${final ? "fill-accent" : "fill-ink"}`}
                  {...small}
                >
                  {stage.total}
                </text>
              </m.g>
            )}
          </m.g>
        );
      })}

      {/* Time axis. */}
      <path d={`M${x0} ${h - 18}H${xMax}`} className="stroke-line" strokeWidth={1.5} fill="none" />
      <path
        d={`M${xMax - 6} ${h - 22}L${xMax} ${h - 18}L${xMax - 6} ${h - 14}`}
        className="stroke-line"
        strokeWidth={1.5}
        fill="none"
      />
    </svg>
  );
}

// Request timeline for the faster-api story: the original chain, then each fix.
// Two layouts, one per breakpoint, so the labels stay legible on phones.
export function WaterfallDiagram({ spec, stepId }: { spec: WaterfallDiagramSpec; stepId: StepId }) {
  return (
    <div className="flex h-full flex-col justify-center p-4 md:p-6">
      <Chart spec={spec} stepId={stepId} layout={LAYOUTS.narrow} className="md:hidden" />
      <Chart spec={spec} stepId={stepId} layout={LAYOUTS.wide} className="hidden md:block" />
      <p className="mt-3 font-mono text-[12px] leading-5 text-muted">{spec.caption}</p>
    </div>
  );
}
