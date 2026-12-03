// Stories: four work stories and four projects. Source of truth: docs/PLAN.md Section 6.4.
// [CONFIRM] lines from the plan carry `needsReview: true`. Diagram states are presentation
// choices and can be tuned freely; the wording and facts cannot.
import type { Photo, Story, StorySlug } from "./types";

// Shown on the hackathon story's Result step, in this order.
export const hackathonPhotos: Photo[] = [
  {
    src: "/images/hackathon/trophy.jpg",
    alt: "The third-place trophy, engraved “Emergences Labs x TinyFish, The AI-Native Talent Hunt Winner”.",
  },
  {
    src: "/images/hackathon/on-stage.jpg",
    alt: "Shivam on stage holding the third-place trophy, under a slide announcing him as overall 3rd.",
  },
  {
    src: "/images/hackathon/winners.jpg",
    alt: "The hackathon winners and organizers posing with their trophies.",
  },
  {
    src: "/images/hackathon/group.jpg",
    alt: "Group photo of the AI-Native Talent Hunt participants in a brick-walled event space.",
  },
];

export const stories: Story[] = [
  // ---------------------------------------------------------------- WORK 01
  {
    slug: "ai-agents",
    section: "work",
    order: 1,
    title: "AI agents that plan and ship code",
    org: "Mindex",
    category: "AI engineering",
    metric: { value: "−60%", label: "manual effort" },
    pitch:
      "Agents that turn requirements into Azure DevOps plans and code changes, with tracing and evals.",
    stack: ["Python", "TypeScript", "Azure DevOps", "GitHub Copilot", "MCP", "tracing", "evals"],
    diagram: {
      kind: "flow",
      nodes: [
        { id: "req", label: "Requirement" },
        { id: "plan", label: "Planning agent" },
        { id: "ado", label: "Azure DevOps", sublabel: "plan + tasks" },
        { id: "impl", label: "Implementation agent" },
        { id: "code", label: "Code changes" },
        { id: "review", label: "Review agents", sublabel: "Copilot + MCP" },
        {
          id: "eng",
          label: "Engineer",
        },
      ],
      edges: [
        // Manual path, shown before the agents exist.
        { id: "m-req-ado", from: "req", to: "ado", label: "manual" },
        { id: "m-ado-code", from: "ado", to: "code", label: "manual" },
        { id: "m-code-eng", from: "code", to: "eng", label: "manual" },
        // Agent path.
        { id: "req-plan", from: "req", to: "plan" },
        { id: "plan-ado", from: "plan", to: "ado" },
        { id: "ado-impl", from: "ado", to: "impl" },
        { id: "impl-code", from: "impl", to: "code" },
        { id: "code-review", from: "code", to: "review" },
        { id: "review-eng", from: "review", to: "eng" },
      ],
      groups: [{ id: "tracing", label: "Tracing + evals", members: ["plan", "impl", "review"] }],
      annotations: [
        { id: "q1", text: "?", target: "m-req-ado" },
        { id: "q2", text: "?", target: "m-ado-code" },
        { id: "q3", text: "?", target: "m-code-eng" },
      ],
      mobile: "vertical",
    },
    steps: [
      {
        id: "situation",
        heading: "Situation",
        body: "Engineering preplanning and implementation meant a lot of repetitive manual work: turning requirements into Azure DevOps plans and tasks, making routine code changes, and reviewing them.",
        needsReview: true,
        diagramState: {
          show: ["req", "ado", "code", "eng", "m-req-ado", "m-ado-code", "m-code-eng"],
          dim: ["m-req-ado", "m-ado-code", "m-code-eng"],
        },
      },
      {
        id: "challenge",
        heading: "Challenge",
        body: "Agents that write plans and code are only useful if the team can trust them. That means seeing what an agent did and measuring whether it's getting better.",
        needsReview: true,
        diagramState: {
          show: ["req", "ado", "code", "eng", "m-req-ado", "m-ado-code", "m-code-eng"],
          highlight: ["m-req-ado", "m-ado-code", "m-code-eng"],
          annotate: ["q1", "q2", "q3"],
        },
      },
      {
        id: "approach",
        heading: "What I did",
        body: "I built AI agents for engineering preplanning and implementation that create Azure DevOps plans and apply code changes, and added tracing and evals to every run. Then I built GitHub Copilot + MCP workflows for multi-agent code review and automatic task creation.",
        diagramState: {
          show: [
            "req",
            "plan",
            "ado",
            "impl",
            "code",
            "review",
            "eng",
            "tracing",
            "req-plan",
            "plan-ado",
            "ado-impl",
            "impl-code",
            "code-review",
            "review-eng",
          ],
          highlight: ["plan", "impl", "review"],
          flow: ["req-plan", "plan-ado", "ado-impl", "impl-code", "code-review", "review-eng"],
        },
      },
      {
        id: "result",
        heading: "Result",
        body: "Manual effort on preplanning and implementation dropped by 60%. The Copilot + MCP workflows cut manual effort by another 40% in their area.",
        highlights: [
          {
            type: "metrics",
            items: [
              { value: "−60%", label: "preplanning and implementation" },
              { value: "−40%", label: "Copilot + MCP workflows" },
            ],
          },
        ],
        diagramState: {
          show: [
            "req",
            "plan",
            "ado",
            "impl",
            "code",
            "review",
            "eng",
            "tracing",
            "req-plan",
            "plan-ado",
            "ado-impl",
            "impl-code",
            "code-review",
            "review-eng",
          ],
          flow: ["req-plan", "plan-ado", "ado-impl", "impl-code", "code-review", "review-eng"],
        },
      },
      {
        id: "learned",
        heading: "Learned",
        body: "Tracing and evals are what turn an agent demo into a tool a team actually relies on.",
        needsReview: true,
        diagramState: {
          show: [
            "req",
            "plan",
            "ado",
            "impl",
            "code",
            "review",
            "eng",
            "tracing",
            "req-plan",
            "plan-ado",
            "ado-impl",
            "impl-code",
            "code-review",
            "review-eng",
          ],
          highlight: ["tracing"],
          dim: ["req", "ado", "code", "eng"],
        },
      },
    ],
  },

  // ---------------------------------------------------------------- WORK 02
  {
    slug: "faster-api",
    section: "work",
    order: 2,
    title: "A 22-minute API call, cut to 3",
    titleAccent: "cut to 3",
    org: "Mindex",
    category: "Backend performance",
    metric: { value: "−85%", label: "response time" },
    pitch:
      "A users endpoint took 22 minutes. I traced it to over-fetching, rebuilt it with stored procedures and parallel calls, and got it to 3.",
    stack: [
      "C#",
      "Entity Framework",
      "SQL stored procedures",
      "parallel async calls",
      "Stopwatch profiling",
    ],
    diagram: {
      kind: "waterfall",
      // Spans follow the real numbers: 22 min before, stored procedures saved about
      // 70% of that, and running the calls in parallel brought it to 3 min.
      stages: [
        {
          label: "Before: Entity Framework",
          bars: ["query 1", "query 2", "query 3"],
          span: 1,
          total: "22 min",
        },
        { label: "Stored procedures", bars: ["proc 1", "proc 2", "proc 3"], span: 0.3 },
        {
          label: "Stored procedures, in parallel",
          bars: ["proc 1", "proc 2", "proc 3"],
          parallel: true,
          span: 3 / 22,
          total: "3 min",
        },
      ],
      caption: "Bar lengths are illustrative; 22 minutes to 3 is the real result.",
      alt: "Request timeline. Before: three Entity Framework queries run one after another, about 22 minutes in total. With stored procedures: the same three calls, much shorter, still one after another. In parallel: all three run at once, about 3 minutes in total.",
    },
    steps: [
      {
        id: "situation",
        heading: "Situation",
        body: "Our users endpoint fed screens that internal users and stakeholders relied on, and it slowed down as the data grew. In production, a single call took about 22 minutes: screens crawled, and even a request from Postman meant a long wait. Fixing it would also show how to speed up other endpoints with the same pattern.",
      },
      {
        id: "challenge",
        heading: "Challenge",
        body: "I traced the whole request and timed each step with Stopwatch. The endpoint ran three large Entity Framework LINQ queries built on seven or eight Include statements, joining table after table for around 40,000 users, each with many fields. Most of that related data never reached the response, yet the database had to fetch it and Entity Framework had to turn it into objects. On top of that, the three queries ran one after another.",
      },
      {
        id: "approach",
        heading: "What I did",
        body: "The quick fixes were tempting: trim the Includes, add AsNoTracking(), run the existing queries in parallel. They were cheaper, but none of them stopped the over-fetching. I replaced the queries with stored procedures that return only the columns the endpoint needs, as flat result sets, and mapped them to the response in C#. Then I ran the three independent calls in parallel. Because it was a significant change to an existing endpoint, I first walked the product owner, senior developers and my manager through the options and trade-offs.",
      },
      {
        id: "result",
        heading: "Result",
        body: "About 20 hours of work took the call from 22 minutes to 3, roughly 85% faster. Stored procedures did most of it, about 70 points; running the calls in parallel added about 15 more. With QA, I tested the new version field by field against the old one, and it shipped with no production issues. I logged the same fix for similar endpoints as tech debt.",
        highlights: [
          { type: "transition", from: "22 min", to: "3 min" },
          { type: "metrics", items: [{ value: "−85%", label: "response time" }] },
          {
            type: "list",
            title: "Test plan, with QA",
            items: [
              "Old and new versions run on the same data, every field compared per user: name, email, username and more",
              "Record counts match: no users missing or duplicated",
              "Users with no related data map cleanly, with empty values instead of errors",
              "Users with many related records come back once, not duplicated",
              "A production-sized run confirms the new timing",
            ],
          },
        ],
      },
      {
        id: "learned",
        heading: "Learned",
        body: "Each Include adds joins and data, whether the endpoint uses it or not. Measure before you optimize: stored procedures fixed what the endpoint fetched, and parallel calls fixed how long it waited. And weigh a quick fix against what the code will cost to maintain.",
      },
    ],
  },

  // ---------------------------------------------------------------- WORK 03
  {
    slug: "missing-errors",
    section: "work",
    order: 3,
    title: "The case of the missing errors",
    org: "Mindex",
    category: "Reliability / observability",
    metric: { value: "10%", label: "of errors lost, caught in testing" },
    pitch:
      "Centralized logging for a legacy .NET app was quietly losing 1 in 10 errors. I found why, proved a replacement, and got every error into CloudWatch and Datadog.",
    stack: [
      "C#",
      ".NET Framework 4.8",
      "Serilog",
      "dependency injection",
      "AWS CloudWatch",
      "Datadog",
      "EC2",
    ],
    diagram: {
      kind: "loss",
      before: { source: "log4net rolling files", sink: "CloudWatch" },
      after: {
        stages: [
          "Serilog",
          "Rolling files, 10 MB × 5",
          "CloudWatch + Datadog agents",
          "CloudWatch + Datadog",
        ],
      },
      alt: "Before: log4net's rolling log files feed CloudWatch, and about 1 in 10 errors is lost as the files roll over. After: Serilog writes rolling files, 10 MB each with 5 kept, which the CloudWatch and Datadog agents ship to CloudWatch and Datadog, with nothing lost.",
    },
    steps: [
      {
        id: "situation",
        heading: "Situation",
        body: "A legacy .NET Framework 4.8 application ran on around 10 EC2 servers with no central place for its errors. When something broke, users saw a generic message on screen, and the team had nothing to go on. I owned adding centralized logging end to end: errors written to rolling log files on each server, shipped from there by the CloudWatch and Datadog agents.",
      },
      {
        id: "challenge",
        heading: "Challenge",
        body: "The plan from preplanning was log4net. I built it, worked out file counts and sizes with the cloud team, and tested it by triggering errors from several app instances, then again with teammates on their own. About 1 in 10 errors never reached CloudWatch. log4net did rotate its files, but messages written as a file rolled over never made it out, and they were lost completely. AWS's documentation said that kind of rotation was supported; in practice, it wasn't.",
      },
      {
        id: "approach",
        heading: "What I did",
        body: "Instead of pushing on with log4net, I wrote down exactly what success meant and every edge case it had failed, then checked NLog and Serilog against that list. Serilog came out ahead, and this time I proved it with a small proof of concept before committing, about 4 hours to build and test the basics. I wired it in through dependency injection so any part of the legacy app could log without setting it up again, and gave the cloud team file-size and retention options with their trade-offs. Throughout, I kept the team updated on the change of plan and the new timeline.",
      },
      {
        id: "result",
        heading: "Result",
        body: "I re-ran the same tests and more: every error reached both CloudWatch and Datadog. The team could investigate errors from one place instead of a generic on-screen message, and it paid off: a configuration error developers hit when loading the app locally surfaced right away through the detailed error messages.",
        highlights: [
          { type: "transition", from: "1 in 10 lost", to: "none lost" },
          {
            type: "list",
            title: "Settled with the cloud team",
            items: [
              "10 MB per file, 5 files kept per server",
              "Sized from total users, expected errors and the size of each error",
              "One set of files, read by both the CloudWatch and Datadog agents",
            ],
          },
        ],
      },
      {
        id: "learned",
        heading: "Learned",
        body: "When behaviour is critical, don't trust the documentation alone: a small proof of concept is cheaper than a full build in the wrong direction. Settle operational requirements like volume, file size and retention before finalizing, and bring options with trade-offs, not a single answer.",
      },
    ],
  },

  // ---------------------------------------------------------------- WORK 04
  {
    slug: "hackathon-3rd-place",
    section: "work",
    order: 4,
    title: "Third place at SF Tech Week",
    org: "AI-Native Talent Hunt Hackathon",
    category: "Oct 2026",
    metric: { value: "3rd", label: "place" },
    pitch:
      "Solved real problems from OpenArt and Dify with a spec-driven workflow using AI coding agents.",
    badges: ["hackathon"],
    stack: ["Codex", "Claude", "Python", "spec-driven development"],
    diagram: {
      kind: "loop",
      steps: [
        "Spec + input data",
        "Plan with Codex",
        "Ask questions first",
        "Implement",
        "Review important code myself",
        "Second review with Claude",
        "Check against acceptance criteria",
      ],
      loopBackLabel: "Something missing? Back to the spec",
      panels: [
        {
          title: "OpenArt",
          steps: [
            "Project memories",
            "Relevance",
            "Resolve dependencies, revisions, and conflicts",
            "Fit token budget",
            "Context for the video assistant",
          ],
        },
        {
          title: "Dify",
          steps: [
            "Prerecorded RAG responses + product guide",
            "Evaluation harness",
            "Reproducible results",
            "Release recommendation",
          ],
        },
      ],
      alt: "A spec-driven loop: spec and input data, plan with Codex, ask questions first, implement, review important code myself, second review with Claude, check against acceptance criteria, and back to the spec when something is missing. Two side panels show the OpenArt and Dify challenge flows.",
    },
    steps: [
      {
        id: "situation",
        heading: "Situation",
        body: "At the AI-Native Talent Hunt Hackathon during SF Tech Week, hosted by Emergences Labs × TinyFish, every challenge was a real problem from a real company.",
      },
      {
        id: "challenge",
        heading: "Challenge",
        body: "I took on two. For OpenArt: a context picker for their video creation assistant that selects the relevant project memories within a token budget, while handling dependencies, revisions, and conflicting information. For Dify: evaluate a RAG support assistant's prerecorded responses against the product guide, build a harness that reproduces the results, and make a release recommendation.",
      },
      {
        id: "approach",
        heading: "What I did",
        body: "I worked spec-first with Codex: gave it the specifications and input data, worked through a plan, and went back to the acceptance criteria whenever something was missing. I reviewed important code myself, which is how I caught a type-checking warning in the Dify evaluation code. We fixed it and confirmed the tests still passed. Then I used Claude as a second reviewer.",
      },
      {
        id: "result",
        heading: "Result",
        body: "3rd place.",
        highlights: [{ type: "photos", fallback: "3rd" }],
      },
      {
        id: "learned",
        heading: "Learned",
        body: "Ask questions before writing code. Keep the conversation open and ask the agent to challenge your understanding. Review important code yourself. Use a second model as a code-review step.",
      },
    ],
  },

  // ---------------------------------------------------------------- PROJECT 01
  {
    slug: "vacate",
    section: "project",
    order: 1,
    title: "Vacate: an AI move-out agent",
    org: "Personal Agents Hackathon",
    category: "San Francisco · Oct 2026 · Team of 3",
    role: "Proposed the idea, drove product decisions, built Telegram selling and negotiation",
    pitch:
      "A personal agent that handles a renter's move-out: lease, listings, buyer negotiation, with human approval on every outbound action.",
    badges: ["hackathon", "live"],
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind",
      "Supabase (Auth, Postgres, Storage)",
      "OpenRouter",
      "Zod",
      "MCP",
      "A2A",
      "Telegram Bot API",
      "Bland",
      "Vercel",
      "Vitest",
    ],
    links: [
      { label: "Live demo", href: "https://ai-moveout-automation-agent-tau.vercel.app" },
      { label: "Demo video", href: "https://youtu.be/mS64XBHnGX0" },
      { label: "Code", href: "https://github.com/ShivamSpm/ai-moveout-automation-agent" },
    ],
    diagram: {
      kind: "flow",
      nodes: [
        { id: "lease", label: "Lease PDF" },
        { id: "photos", label: "Item photos" },
        { id: "messages", label: "Buyer messages" },
        { id: "agent", label: "Agent", sublabel: "OpenRouter" },
        {
          id: "policy",
          label: "Policy layer in code",
          sublabel: "price floor · pickup deadline · address checks",
        },
        {
          id: "review",
          label: "Review card",
          sublabel: "approval bound to a hash of the exact content",
        },
        { id: "telegram", label: "Telegram" },
        { id: "muse", label: "Muse", sublabel: "via MCP/A2A" },
        { id: "bland", label: "Bland calls" },
        { id: "supabase", label: "Supabase", sublabel: "row-level security" },
      ],
      edges: [
        { id: "lease-agent", from: "lease", to: "agent" },
        { id: "photos-agent", from: "photos", to: "agent" },
        { id: "messages-agent", from: "messages", to: "agent" },
        { id: "agent-policy", from: "agent", to: "policy" },
        { id: "policy-review", from: "policy", to: "review" },
        { id: "review-telegram", from: "review", to: "telegram" },
        { id: "review-muse", from: "review", to: "muse" },
        { id: "review-bland", from: "review", to: "bland" },
        { id: "agent-supabase", from: "agent", to: "supabase" },
      ],
      tagline: "The model proposes. The code decides.",
      mobile: "vertical",
    },
    steps: [
      {
        id: "situation",
        heading: "Situation",
        body: "Moving out means reading a lease, chasing a landlord, booking cleaners and movers, and selling everything you own, all before a hard deadline.",
        diagramState: { show: ["lease", "photos", "messages"] },
      },
      {
        id: "challenge",
        heading: "Challenge",
        body: "An agent that sends messages and makes deals on your behalf has to be safe: no deals below your minimum, no duplicate sends, no acting on injected instructions.",
        diagramState: {
          show: [
            "lease",
            "photos",
            "messages",
            "agent",
            "telegram",
            "muse",
            "bland",
            "lease-agent",
            "photos-agent",
            "messages-agent",
          ],
          highlight: ["agent"],
          dim: ["telegram", "muse", "bland"],
        },
      },
      {
        id: "approach",
        heading: "What I did",
        body: "Our team of three built Vacate: the lease becomes a dated checklist with page references, a photo becomes a draft listing, and the agent negotiates with buyers in parallel. Every outbound action becomes a review card whose approval is tied to a hash of the exact content. Policy checks run in code, not in the prompt. My part: I proposed the idea, drove the product decisions, and built selling on Telegram with the agent's buyer negotiation, then explored extending it to Facebook Marketplace.",
        needsReview: true,
        reviewNote: "Rewritten to credit the team of three and add your part.",
        diagramState: {
          show: [
            "lease",
            "photos",
            "messages",
            "agent",
            "policy",
            "review",
            "telegram",
            "muse",
            "bland",
            "lease-agent",
            "photos-agent",
            "messages-agent",
            "agent-policy",
            "policy-review",
            "review-telegram",
            "review-muse",
            "review-bland",
          ],
          highlight: ["policy", "review"],
          flow: ["agent-policy", "policy-review"],
        },
      },
      {
        id: "result",
        heading: "Result",
        body: "Live: accounts, lease-to-checklist, photo-to-listing, and Telegram selling with agent negotiation. The same tools are exposed over MCP and A2A so other agents can act for the renter.",
        highlights: [
          {
            type: "list",
            title: "Engineering details",
            items: [
              "Exactly-once external actions via an atomic claim",
              "One active buyer per item via a partial unique index",
              "Row-level security everywhere",
              "A per-instance spend cap",
              "Prompt-injection defenses",
            ],
          },
        ],
        diagramState: {
          show: [
            "lease",
            "photos",
            "messages",
            "agent",
            "policy",
            "review",
            "telegram",
            "muse",
            "bland",
            "supabase",
            "lease-agent",
            "photos-agent",
            "messages-agent",
            "agent-policy",
            "policy-review",
            "review-telegram",
            "review-muse",
            "review-bland",
            "agent-supabase",
          ],
          flow: [
            "lease-agent",
            "photos-agent",
            "messages-agent",
            "agent-policy",
            "policy-review",
            "review-telegram",
            "review-muse",
            "review-bland",
          ],
        },
      },
      {
        id: "learned",
        heading: "Learned",
        body: "Let the model propose and the code decide. Guardrails belong in code you can test.",
        needsReview: true,
        diagramState: {
          show: [
            "lease",
            "photos",
            "messages",
            "agent",
            "policy",
            "review",
            "telegram",
            "muse",
            "bland",
            "supabase",
            "lease-agent",
            "photos-agent",
            "messages-agent",
            "agent-policy",
            "policy-review",
            "review-telegram",
            "review-muse",
            "review-bland",
            "agent-supabase",
          ],
          highlight: ["policy"],
          dim: ["lease", "photos", "messages", "telegram", "muse", "bland", "supabase"],
        },
      },
    ],
  },

  // ---------------------------------------------------------------- PROJECT 02
  {
    slug: "hollow-manor",
    section: "project",
    order: 2,
    title: "Hollow Manor: AI agents escape a haunted house",
    org: "Haunted Hacks: Realtime AI Edition",
    category: "Oct 31, 2026 · Built in 5 hours · Team of 2",
    role: "Owned the backend: engine, actor, orchestrator",
    pitch:
      "Three AI agents from two vendors, each with private knowledge, coordinate in real time to escape.",
    badges: ["hackathon"],
    stack: [
      "TypeScript",
      "Bun",
      "React",
      "Vite",
      "Tailwind",
      "Motion",
      "Agent Relay",
      "Durable Actors",
      "Claude Code",
      "Codex CLI",
      "ElevenLabs",
      "OpenAI speech-to-text",
    ],
    links: [
      { label: "Demo video", href: "https://youtu.be/TuA9KB2804E" },
      { label: "Code", href: "https://github.com/ShivamSpm/ai-agents-collaboration-escape-room" },
    ],
    diagram: {
      kind: "flow",
      nodes: [
        { id: "medium", label: "Medium", sublabel: "Claude Code · reads clues" },
        { id: "electrician", label: "Electrician", sublabel: "Codex CLI · controls power" },
        { id: "locksmith", label: "Locksmith", sublabel: "Codex CLI · enters codes" },
        { id: "relay", label: "Agent Relay", sublabel: "#manor channel" },
        { id: "orchestrator", label: "Orchestrator" },
        {
          id: "manor",
          label: "Manor",
          sublabel: "Durable Actor + deterministic rules engine · 21 unit tests",
        },
        { id: "ui", label: "Live web UI" },
        { id: "operator", label: "Operator", sublabel: "whisper orders, collapse a corridor" },
      ],
      edges: [
        { id: "medium-relay", from: "medium", to: "relay" },
        { id: "electrician-relay", from: "electrician", to: "relay" },
        { id: "locksmith-relay", from: "locksmith", to: "relay" },
        { id: "relay-orchestrator", from: "relay", to: "orchestrator" },
        { id: "orchestrator-manor", from: "orchestrator", to: "manor" },
        { id: "manor-ui", from: "manor", to: "ui" },
        { id: "operator-orchestrator", from: "operator", to: "orchestrator" },
      ],
      mobile: "vertical",
    },
    steps: [
      {
        id: "situation",
        heading: "Situation",
        body: "Can AI agents from different vendors cooperate when none of them has the full picture?",
        diagramState: { show: ["medium", "electrician", "locksmith"] },
      },
      {
        id: "challenge",
        heading: "Challenge",
        body: "Each agent knows things the others don't. The game state must stay correct even if agents misfire or the server crashes mid-run.",
        diagramState: {
          show: [
            "medium",
            "electrician",
            "locksmith",
            "relay",
            "medium-relay",
            "electrician-relay",
            "locksmith-relay",
          ],
          flow: ["medium-relay", "electrician-relay", "locksmith-relay"],
        },
      },
      {
        id: "approach",
        heading: "What I did",
        body: "I built the backend: a pure TypeScript rules engine that validates every action, a Durable Actor that owns game state and persists each action, and an orchestrator that spawns the agents, turns their messages into actions, and queues actions through outages.",
        diagramState: {
          show: [
            "medium",
            "electrician",
            "locksmith",
            "relay",
            "orchestrator",
            "manor",
            "ui",
            "operator",
            "medium-relay",
            "electrician-relay",
            "locksmith-relay",
            "relay-orchestrator",
            "orchestrator-manor",
            "manor-ui",
            "operator-orchestrator",
          ],
          highlight: ["orchestrator", "manor"],
          flow: [
            "medium-relay",
            "electrician-relay",
            "locksmith-relay",
            "relay-orchestrator",
            "orchestrator-manor",
          ],
        },
      },
      {
        id: "result",
        heading: "Result",
        // The plan gives only the three cards; the body repeats them as the text alternative.
        body: "Clean run: escaped in 36s, 15 actions, 0 failed. Corridor collapsed mid-run: replanned via a secret passage, escaped in 90s, 21 actions, 0 failed. Server killed mid-run: resumed at the same state, no actions lost or duplicated.",
        highlights: [
          {
            type: "cards",
            items: [
              { title: "Clean run", body: "Escaped in 36s, 15 actions, 0 failed." },
              {
                title: "Corridor collapsed mid-run",
                body: "Replanned via a secret passage, escaped in 90s, 21 actions, 0 failed.",
              },
              {
                title: "Server killed mid-run",
                body: "Resumed at the same state, no actions lost or duplicated.",
              },
            ],
          },
        ],
        diagramState: {
          show: [
            "medium",
            "electrician",
            "locksmith",
            "relay",
            "orchestrator",
            "manor",
            "ui",
            "operator",
            "medium-relay",
            "electrician-relay",
            "locksmith-relay",
            "relay-orchestrator",
            "orchestrator-manor",
            "manor-ui",
            "operator-orchestrator",
          ],
          flow: [
            "medium-relay",
            "electrician-relay",
            "locksmith-relay",
            "relay-orchestrator",
            "orchestrator-manor",
            "manor-ui",
            "operator-orchestrator",
          ],
        },
      },
      {
        id: "learned",
        heading: "Learned",
        body: "Agents propose, a deterministic engine decides. That's what makes multi-agent systems reliable and replayable.",
        needsReview: true,
        diagramState: {
          show: [
            "medium",
            "electrician",
            "locksmith",
            "relay",
            "orchestrator",
            "manor",
            "ui",
            "operator",
            "medium-relay",
            "electrician-relay",
            "locksmith-relay",
            "relay-orchestrator",
            "orchestrator-manor",
            "manor-ui",
            "operator-orchestrator",
          ],
          highlight: ["manor"],
          dim: ["relay", "ui", "operator"],
        },
      },
    ],
  },

  // ---------------------------------------------------------------- PROJECT 03
  {
    slug: "appeal-agent",
    section: "project",
    order: 3,
    title: "AI Health Insurance Appeal Agent",
    pitch: "Drafts policy-cited insurance appeals from denial letters, for human review.",
    badges: ["in-progress"],
    stack: ["Python", "TypeScript", "Next.js", "FastAPI", "Hermes Agent", "Crusoe"],
    links: [
      { label: "Code", href: "https://github.com/ShivamSpm/ai-health-insurance-appeal-agent" },
    ],
    diagram: {
      kind: "flow",
      nodes: [
        { id: "letter", label: "Denial letter" },
        { id: "plandoc", label: "Plan document" },
        { id: "classify", label: "Classify denial reason" },
        { id: "clause", label: "Find governing plan clause" },
        { id: "evidence", label: "List missing evidence" },
        { id: "deadline", label: "Compute appeal deadline" },
        { id: "draft", label: "Draft appeal", sublabel: "every claim cites the plan" },
        { id: "human", label: "Human review" },
        { id: "evals", label: "40-case eval suite" },
      ],
      edges: [
        { id: "letter-classify", from: "letter", to: "classify" },
        { id: "plandoc-classify", from: "plandoc", to: "classify" },
        { id: "classify-clause", from: "classify", to: "clause" },
        { id: "clause-evidence", from: "clause", to: "evidence" },
        { id: "evidence-deadline", from: "evidence", to: "deadline" },
        { id: "deadline-draft", from: "deadline", to: "draft" },
        { id: "draft-human", from: "draft", to: "human" },
        { id: "evals-agent", from: "evals", to: "agent" },
      ],
      groups: [
        {
          id: "agent",
          label: "Agent",
          members: ["classify", "clause", "evidence", "deadline", "draft"],
        },
      ],
      footnote: "Synthetic data from a fictional insurer, no real patient data.",
      mobile: "vertical",
    },
    steps: [
      {
        id: "situation",
        heading: "Situation",
        body: "Appealing a denied health-insurance claim means decoding a denial letter, digging through a plan document, and hitting a deadline.",
        diagramState: { show: ["letter", "plandoc"] },
      },
      {
        id: "challenge",
        heading: "Challenge",
        body: "Every claim in an appeal has to be correct and traceable to the plan. A confident but wrong draft is worse than none.",
        diagramState: {
          show: ["letter", "plandoc", "draft", "human"],
          highlight: ["draft"],
        },
      },
      {
        id: "approach",
        heading: "What I did",
        body: "Built an agent that explains the denial, finds the governing clause, lists missing evidence, computes the deadline, and drafts a plan-cited appeal. It never sends anything; a human reviews and edits. Built a 40-case eval suite to measure it.",
        diagramState: {
          show: [
            "letter",
            "plandoc",
            "classify",
            "clause",
            "evidence",
            "deadline",
            "draft",
            "human",
            "evals",
            "agent",
            "letter-classify",
            "plandoc-classify",
            "classify-clause",
            "clause-evidence",
            "evidence-deadline",
            "deadline-draft",
            "draft-human",
            "evals-agent",
          ],
          highlight: ["human", "evals"],
          flow: [
            "letter-classify",
            "plandoc-classify",
            "classify-clause",
            "clause-evidence",
            "evidence-deadline",
            "deadline-draft",
            "draft-human",
          ],
        },
      },
      {
        id: "result",
        heading: "Result",
        body: "Evals raised denial-classification accuracy from 72% to 93% and cut cost per case by 45%.",
        highlights: [
          {
            type: "bar",
            label: "Denial-classification accuracy",
            from: 72,
            to: 93,
            unit: "%",
          },
          { type: "chip", text: "−45% cost per case" },
        ],
        diagramState: {
          show: [
            "letter",
            "plandoc",
            "classify",
            "clause",
            "evidence",
            "deadline",
            "draft",
            "human",
            "evals",
            "agent",
            "letter-classify",
            "plandoc-classify",
            "classify-clause",
            "clause-evidence",
            "evidence-deadline",
            "deadline-draft",
            "draft-human",
            "evals-agent",
          ],
          highlight: ["evals", "classify"],
          flow: ["evals-agent"],
        },
      },
      {
        id: "learned",
        heading: "Learned",
        body: "Evals first. You can't improve an agent you can't measure.",
        needsReview: true,
        diagramState: {
          show: [
            "letter",
            "plandoc",
            "classify",
            "clause",
            "evidence",
            "deadline",
            "draft",
            "human",
            "evals",
            "agent",
            "letter-classify",
            "plandoc-classify",
            "classify-clause",
            "clause-evidence",
            "evidence-deadline",
            "deadline-draft",
            "draft-human",
            "evals-agent",
          ],
          highlight: ["evals"],
          dim: ["letter", "plandoc", "human"],
        },
      },
    ],
  },

  // ---------------------------------------------------------------- PROJECT 04
  {
    slug: "incident-investigator",
    section: "project",
    order: 4,
    title: "AI Incident Investigator",
    pitch:
      "An agent that correlates logs, metrics, traces, and dependencies to find the root cause, with human-approved fixes.",
    badges: ["in-progress"],
    stack: [
      "Python",
      "TypeScript",
      "React",
      "FastAPI",
      "Hermes Agent",
      "MCP",
      "OpenTelemetry",
      "Docker",
    ],
    links: [{ label: "Code", href: "https://github.com/ShivamSpm/AI-Incident-Investigator" }],
    diagram: {
      kind: "flow",
      // Everything in this diagram is planned; the footnote says what's built today.
      nodes: [
        { id: "console", label: "React console", status: "planned" },
        {
          id: "api",
          label: "FastAPI",
          sublabel: "incident state, evidence, approval checks",
          status: "planned",
        },
        { id: "hermes", label: "Hermes agent", sublabel: "+ versioned skills", status: "planned" },
        { id: "mcp", label: "Typed MCP tools", status: "planned" },
        { id: "otel", label: "OpenTelemetry telemetry", status: "planned" },
        {
          id: "remediation",
          label: "Remediation",
          sublabel: "allowlisted actions only",
          status: "planned",
        },
      ],
      edges: [
        { id: "console-api", from: "console", to: "api" },
        { id: "api-hermes", from: "api", to: "hermes" },
        { id: "hermes-mcp", from: "hermes", to: "mcp" },
        { id: "mcp-otel", from: "mcp", to: "otel" },
        { id: "api-remediation", from: "api", to: "remediation", label: "approval gate" },
      ],
      footnote:
        "Planned architecture. Built so far: a deterministic baseline with read-only tools, evidence-linked JSON diagnoses, a versioned investigation skill, and regression evals.",
      mobile: "vertical",
    },
    steps: [
      {
        id: "situation",
        heading: "Situation",
        body: "When a service fails, engineers jump between logs, metrics, and traces to find out why.",
        diagramState: { show: ["otel"] },
      },
      {
        id: "challenge",
        heading: "Challenge",
        body: "An AI investigator must cite real evidence, say 'inconclusive' when the evidence isn't there, and never run unsafe fixes.",
        diagramState: {
          show: ["hermes", "mcp", "otel", "remediation", "hermes-mcp", "mcp-otel"],
          highlight: ["remediation"],
        },
      },
      {
        id: "approach",
        heading: "What I'm building",
        body: "A deterministic baseline today: read-only tools, evidence-linked JSON diagnoses, a versioned investigation skill, and regression evals. Next: Hermes agent, MCP tools, OpenTelemetry data, and a React console.",
        diagramState: {
          show: [
            "console",
            "api",
            "hermes",
            "mcp",
            "otel",
            "remediation",
            "console-api",
            "api-hermes",
            "hermes-mcp",
            "mcp-otel",
            "api-remediation",
          ],
          highlight: ["api-remediation"],
          flow: ["console-api", "api-hermes", "hermes-mcp", "mcp-otel"],
        },
      },
      {
        id: "result",
        heading: "Result (so far)",
        body: "Baseline diagnoses a sample checkout/payment incident with evidence IDs, and returns 'inconclusive' when evidence is missing.",
        highlights: [{ type: "chip", text: "In progress" }],
        diagramState: {
          show: [
            "console",
            "api",
            "hermes",
            "mcp",
            "otel",
            "remediation",
            "console-api",
            "api-hermes",
            "hermes-mcp",
            "mcp-otel",
            "api-remediation",
          ],
          dim: ["console", "hermes", "mcp", "otel"],
        },
      },
      {
        id: "learned",
        heading: "Learned / next",
        body: "Design the safety boundary first: the agent investigates, the application decides what's allowed.",
        needsReview: true,
        diagramState: {
          show: [
            "console",
            "api",
            "hermes",
            "mcp",
            "otel",
            "remediation",
            "console-api",
            "api-hermes",
            "hermes-mcp",
            "mcp-otel",
            "api-remediation",
          ],
          highlight: ["api", "api-remediation"],
          dim: ["console", "otel"],
        },
      },
    ],
  },
];

export const workStories = stories
  .filter((s) => s.section === "work")
  .sort((a, b) => a.order - b.order);

export const projectStories = stories
  .filter((s) => s.section === "project")
  .sort((a, b) => a.order - b.order);

/** Work stories first, then projects. "Next story" follows this order and wraps around. */
export const storyOrder = [...workStories, ...projectStories];

export function getStory(slug: string): Story | undefined {
  return stories.find((s) => s.slug === slug);
}

export function getNextStory(slug: StorySlug): Story {
  const i = storyOrder.findIndex((s) => s.slug === slug);
  return storyOrder[(i + 1) % storyOrder.length];
}

/** Steps shown on the site: those whose body is still a TODO(shivam) are hidden. */
export function visibleSteps(story: Story) {
  return story.steps.filter((step) => !step.body.includes("TODO(shivam)"));
}
