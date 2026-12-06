// Hand-tuned positions for each flow diagram, one wide (desktop) and one narrow
// (phone, flowing top to bottom). Presentation only: labels and connections live in
// the story content. Node x/y are centers; heights follow the wrapped text.
import type { StorySlug } from "@/content/types";
import type { Route } from "./geometry";

export type EdgeLayout = {
  route?: Route;
  /** Absolute label position, for edges whose default spot collides with something. */
  label?: { x: number; y: number; anchor?: "start" | "middle" | "end"; maxChars?: number };
};

export type FlowLayout = {
  w: number;
  h: number;
  nodes: Record<string, { x: number; y: number; w: number }>;
  edges?: Record<string, EdgeLayout>;
  tagline?: { x: number; y: number; anchor: "start" | "middle" | "end" };
};

export type FlowLayouts = { wide: FlowLayout; narrow: FlowLayout };

export const flowLayouts: Partial<Record<StorySlug, FlowLayouts>> = {
  // The Lambda chain runs left to right inside its EventBridge band; config and the
  // console sit underneath, feeding the band from below.
  integrations: {
    wide: {
      w: 680,
      h: 330,
      nodes: {
        hr: { x: 70, y: 95, w: 110 },
        trigger: { x: 200, y: 95, w: 110 },
        fetch: { x: 330, y: 95, w: 110 },
        transform: { x: 470, y: 95, w: 130 },
        sync: { x: 605, y: 95, w: 110 },
        target: { x: 605, y: 285, w: 120 },
        config: { x: 330, y: 270, w: 150 },
        console: { x: 140, y: 270, w: 150 },
      },
    },
    narrow: {
      w: 340,
      h: 640,
      nodes: {
        hr: { x: 170, y: 40, w: 200 },
        trigger: { x: 170, y: 140, w: 240 },
        fetch: { x: 170, y: 225, w: 240 },
        transform: { x: 170, y: 320, w: 240 },
        sync: { x: 170, y: 415, w: 240 },
        target: { x: 100, y: 530, w: 160 },
        config: { x: 265, y: 530, w: 130 },
        console: { x: 265, y: 610, w: 130 },
      },
    },
  },

  // Plan and code run along the top; the developer's PR drops to the review row below.
  "ai-agents": {
    wide: {
      w: 680,
      h: 360,
      nodes: {
        req: { x: 60, y: 90, w: 96 },
        preplan: { x: 185, y: 90, w: 110 },
        ado: { x: 325, y: 90, w: 125 },
        impl: { x: 465, y: 90, w: 115 },
        dev: { x: 605, y: 90, w: 110 },
        pr: { x: 60, y: 285, w: 96 },
        reviewer: { x: 185, y: 285, w: 110 },
        verifier: { x: 325, y: 285, w: 125 },
        comments: { x: 465, y: 285, w: 115 },
        eng: { x: 605, y: 285, w: 110 },
      },
      edges: { "dev-pr": { route: "vhv" } },
    },
    // Two columns: plan and code down the left, review down the right. The PR edge
    // climbs the gutter between them.
    narrow: {
      w: 340,
      h: 490,
      nodes: {
        req: { x: 80, y: 40, w: 130 },
        preplan: { x: 80, y: 135, w: 130 },
        ado: { x: 80, y: 230, w: 130 },
        impl: { x: 80, y: 325, w: 130 },
        dev: { x: 80, y: 440, w: 130 },
        pr: { x: 260, y: 40, w: 130 },
        reviewer: { x: 260, y: 135, w: 130 },
        verifier: { x: 260, y: 230, w: 130 },
        comments: { x: 260, y: 335, w: 130 },
        eng: { x: 260, y: 440, w: 130 },
      },
      edges: { "dev-pr": { route: "hvh" } },
    },
  },

  // The pipeline runs along the top; the manual Excel routine (shown first) and
  // CloudWatch share the row below, never at the same time.
  "analytics-dashboard": {
    wide: {
      w: 680,
      h: 310,
      nodes: {
        s3: { x: 65, y: 80, w: 110 },
        ingest: { x: 200, y: 80, w: 125 },
        rds: { x: 340, y: 80, w: 115 },
        api: { x: 480, y: 80, w: 125 },
        ui: { x: 615, y: 80, w: 110 },
        users: { x: 615, y: 245, w: 110 },
        excel: { x: 340, y: 245, w: 130 },
        cw: { x: 200, y: 245, w: 125 },
      },
      edges: {
        "s3-excel": { route: "vh" },
        "api-cw": { route: "vh" },
      },
    },
    narrow: {
      w: 340,
      h: 520,
      nodes: {
        s3: { x: 110, y: 40, w: 180 },
        ingest: { x: 110, y: 135, w: 180 },
        rds: { x: 110, y: 230, w: 180 },
        api: { x: 110, y: 325, w: 180 },
        ui: { x: 110, y: 420, w: 180 },
        users: { x: 110, y: 495, w: 180 },
        cw: { x: 275, y: 230, w: 110 },
        excel: { x: 275, y: 325, w: 110 },
      },
      edges: {
        "s3-excel": { route: "hv" },
        "excel-users": { route: "vh", label: { x: 267, y: 425, anchor: "end" } },
        "ingest-cw": { route: "hv" },
        "api-cw": { route: "hv" },
      },
    },
  },

  vacate: {
    wide: {
      w: 680,
      h: 420,
      nodes: {
        lease: { x: 75, y: 90, w: 120 },
        photos: { x: 75, y: 175, w: 120 },
        messages: { x: 75, y: 260, w: 120 },
        agent: { x: 230, y: 175, w: 110 },
        supabase: { x: 230, y: 320, w: 110 },
        policy: { x: 395, y: 175, w: 170 },
        review: { x: 395, y: 320, w: 170 },
        telegram: { x: 595, y: 255, w: 130 },
        muse: { x: 595, y: 320, w: 130 },
        bland: { x: 595, y: 385, w: 130 },
      },
      tagline: { x: 660, y: 44, anchor: "end" },
    },
    narrow: {
      w: 340,
      h: 560,
      nodes: {
        lease: { x: 60, y: 40, w: 100 },
        photos: { x: 170, y: 40, w: 100 },
        messages: { x: 280, y: 40, w: 100 },
        agent: { x: 120, y: 140, w: 140 },
        supabase: { x: 275, y: 140, w: 110 },
        policy: { x: 170, y: 250, w: 260 },
        review: { x: 170, y: 360, w: 260 },
        telegram: { x: 60, y: 470, w: 100 },
        muse: { x: 170, y: 470, w: 100 },
        bland: { x: 280, y: 470, w: 100 },
      },
      // Leave from the bottom so these don't cut through the neighbouring boxes.
      edges: {
        "messages-agent": { route: "vhv" },
        "review-telegram": { route: "vhv" },
        "review-bland": { route: "vhv" },
      },
      tagline: { x: 170, y: 540, anchor: "middle" },
    },
  },

  // The per-PR loop runs left to right inside its band; the PR drops below and splits
  // into merged and open.
  swarms: {
    wide: {
      w: 680,
      h: 380,
      nodes: {
        bug: { x: 70, y: 100, w: 115 },
        repro: { x: 210, y: 100, w: 115 },
        test: { x: 340, y: 100, w: 115 },
        fix: { x: 470, y: 100, w: 115 },
        pr: { x: 420, y: 275, w: 130 },
        merged: { x: 600, y: 220, w: 150 },
        open: { x: 600, y: 330, w: 150 },
      },
      edges: {
        "fix-pr": { route: "vhv" },
        "pr-merged": { route: "hvh" },
        "pr-open": { route: "hvh" },
      },
    },
    narrow: {
      w: 340,
      h: 630,
      nodes: {
        bug: { x: 170, y: 40, w: 220 },
        repro: { x: 170, y: 150, w: 220 },
        test: { x: 170, y: 240, w: 220 },
        fix: { x: 170, y: 330, w: 220 },
        pr: { x: 170, y: 445, w: 240 },
        merged: { x: 88, y: 565, w: 145 },
        open: { x: 252, y: 565, w: 145 },
      },
      edges: {
        "pr-merged": { route: "vhv" },
        "pr-open": { route: "vhv" },
      },
    },
  },

  "hollow-manor": {
    wide: {
      w: 680,
      h: 380,
      nodes: {
        medium: { x: 80, y: 85, w: 140 },
        electrician: { x: 80, y: 185, w: 140 },
        locksmith: { x: 80, y: 285, w: 140 },
        relay: { x: 245, y: 185, w: 120 },
        orchestrator: { x: 400, y: 185, w: 130 },
        operator: { x: 400, y: 315, w: 130 },
        manor: { x: 580, y: 185, w: 160 },
        ui: { x: 580, y: 320, w: 130 },
      },
    },
    narrow: {
      w: 340,
      h: 500,
      nodes: {
        medium: { x: 60, y: 52, w: 100 },
        electrician: { x: 170, y: 52, w: 100 },
        locksmith: { x: 280, y: 52, w: 100 },
        relay: { x: 120, y: 165, w: 180 },
        orchestrator: { x: 120, y: 255, w: 180 },
        operator: { x: 280, y: 255, w: 100 },
        manor: { x: 120, y: 365, w: 220 },
        ui: { x: 120, y: 465, w: 180 },
      },
    },
  },

  // Inputs feed the agent loop from the left; the draft goes to review on the right,
  // and traces flow down into the evals.
  "appeal-agent": {
    wide: {
      w: 680,
      h: 370,
      nodes: {
        letter: { x: 65, y: 115, w: 100 },
        note: { x: 65, y: 180, w: 100 },
        plandoc: { x: 65, y: 245, w: 100 },
        skills: { x: 335, y: 75, w: 150 },
        tools: { x: 200, y: 180, w: 115 },
        llm: { x: 335, y: 180, w: 115 },
        submit: { x: 470, y: 180, w: 115 },
        draft: { x: 612, y: 180, w: 110 },
        ui: { x: 612, y: 320, w: 110 },
        traces: { x: 335, y: 320, w: 120 },
        evals: { x: 480, y: 320, w: 130 },
      },
    },
    narrow: {
      w: 340,
      h: 650,
      nodes: {
        letter: { x: 60, y: 40, w: 100 },
        note: { x: 170, y: 40, w: 100 },
        plandoc: { x: 280, y: 40, w: 100 },
        tools: { x: 105, y: 150, w: 160 },
        skills: { x: 265, y: 150, w: 120 },
        llm: { x: 105, y: 245, w: 160 },
        submit: { x: 105, y: 340, w: 160 },
        draft: { x: 105, y: 490, w: 160 },
        ui: { x: 105, y: 590, w: 160 },
        traces: { x: 265, y: 490, w: 120 },
        evals: { x: 265, y: 595, w: 120 },
      },
      edges: {
        "letter-tools": { route: "vhv" },
        "note-tools": { route: "vhv" },
        "plandoc-tools": { route: "vhv" },
        "skills-llm": { route: "vh" },
      },
    },
  },

  "incident-investigator": {
    wide: {
      w: 680,
      h: 340,
      nodes: {
        console: { x: 75, y: 110, w: 120 },
        api: { x: 245, y: 110, w: 160 },
        hermes: { x: 420, y: 110, w: 130 },
        mcp: { x: 585, y: 110, w: 130 },
        otel: { x: 585, y: 260, w: 130 },
        remediation: { x: 245, y: 280, w: 160 },
      },
    },
    narrow: {
      w: 340,
      h: 480,
      nodes: {
        console: { x: 120, y: 45, w: 180 },
        api: { x: 120, y: 145, w: 180 },
        hermes: { x: 120, y: 265, w: 180 },
        mcp: { x: 120, y: 355, w: 180 },
        otel: { x: 120, y: 445, w: 180 },
        remediation: { x: 285, y: 355, w: 100 },
      },
      edges: {
        "api-remediation": {
          route: "hv",
          label: { x: 279, y: 248, anchor: "end", maxChars: 9 },
        },
      },
    },
  },
};
