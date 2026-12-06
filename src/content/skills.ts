// Skills, grouped. Source of truth: docs/PLAN.md Section 6.6.
// `usedIn` only links stories whose stack or text in the plan names the skill.
import type { SkillGroup } from "./types";

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    skills: [
      {
        name: "Python",
        usedIn: [
          "ai-agents",
          "analytics-dashboard",
          "hackathon-3rd-place",
          "swarms",
          "appeal-agent",
          "incident-investigator",
        ],
      },
      {
        name: "TypeScript",
        usedIn: [
          "analytics-dashboard",
          "vacate",
          "hollow-manor",
          "appeal-agent",
          "incident-investigator",
        ],
      },
      { name: "JavaScript" },
      { name: "C#", usedIn: ["integrations", "faster-api", "missing-errors"] },
      { name: "SQL", usedIn: ["analytics-dashboard", "faster-api"] },
    ],
  },
  {
    title: "Frontend",
    skills: [
      {
        name: "React",
        usedIn: ["analytics-dashboard", "vacate", "hollow-manor", "incident-investigator"],
      },
      { name: "Next.js", usedIn: ["vacate", "appeal-agent"] },
      { name: "Angular", usedIn: ["integrations"] },
      { name: "Tailwind CSS", usedIn: ["vacate", "hollow-manor"] },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js" },
      { name: "FastAPI", usedIn: ["appeal-agent", "incident-investigator"] },
      { name: ".NET / Entity Framework", usedIn: ["faster-api"] },
      { name: "REST APIs" },
    ],
  },
  {
    // "LangChain-style multi-agent workflows" is omitted, as the plan allows when unsure.
    title: "AI engineering",
    skills: [
      {
        name: "AI agents",
        usedIn: [
          "ai-agents",
          "swarms",
          "vacate",
          "hollow-manor",
          "appeal-agent",
          "incident-investigator",
        ],
      },
      { name: "MCP", usedIn: ["ai-agents", "vacate", "appeal-agent", "incident-investigator"] },
      { name: "A2A", usedIn: ["vacate"] },
      { name: "evals", usedIn: ["ai-agents", "appeal-agent", "incident-investigator"] },
      { name: "tracing", usedIn: ["ai-agents"] },
      { name: "OpenTelemetry", usedIn: ["ai-agents", "incident-investigator"] },
      { name: "OpenRouter", usedIn: ["vacate"] },
      { name: "GitHub Copilot", usedIn: ["ai-agents"] },
      { name: "Codex", usedIn: ["hackathon-3rd-place", "hollow-manor"] },
      { name: "Claude Code", usedIn: ["hollow-manor"] },
    ],
  },
  {
    title: "Cloud and infra",
    skills: [
      {
        name: "AWS (Lambda, EventBridge, SNS, SQS, DynamoDB, CloudWatch, Cognito, CloudFormation)",
        usedIn: ["integrations", "analytics-dashboard", "missing-errors"],
      },
      { name: "Docker", usedIn: ["incident-investigator"] },
      { name: "Vercel", usedIn: ["vacate"] },
      { name: "Supabase", usedIn: ["vacate"] },
      { name: "Datadog", usedIn: ["missing-errors"] },
    ],
  },
  {
    title: "Practices",
    skills: [
      { name: "event-driven microservices", usedIn: ["integrations"] },
      { name: "performance optimization", usedIn: ["analytics-dashboard", "faster-api"] },
      { name: "observability", usedIn: ["missing-errors"] },
      { name: "code review", usedIn: ["ai-agents", "hackathon-3rd-place"] },
      { name: "spec-driven development", usedIn: ["hackathon-3rd-place"] },
    ],
  },
];
