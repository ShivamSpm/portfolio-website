// Experience timeline. Source of truth: docs/PLAN.md Section 6.5 (highlights from the Dec 2026 resume).
import type { Award, Education, Role } from "./types";

export const roles: Role[] = [
  {
    title: "Software Engineer",
    org: "Mindex",
    dates: "Oct 2023 – Jul 2026",
    highlights: [
      "Developed AI agents that turn feature requests into Azure DevOps plans and draft code changes, with tracing and a 60-case eval set, reducing development time by 60%",
      "Built AI agent workflows using GitHub Copilot and MCP, including multi-agent code review and automating task creation, cutting review time by 55%",
      "Led a team of 3 developers and collaborated with clients to deliver end-to-end enhancements across 3 event-driven microservices using C#, Angular, AWS Lambda, and CloudFormation",
      "Designed and built an analytics dashboard for medical-equipment data using Python, React, TypeScript, SQL, and AWS (Lambda, API Gateway, and RDS), saving stakeholders 10+ hrs/week of analysis",
      "Replaced Entity Framework LINQ with SQL stored procedures and parallelized 3 database calls in C#, dropping production API response time from 22 min to 3 min",
      "Owned the end-to-end implementation of production logging for a C# application in AWS CloudWatch and Datadog, fixing a gap that dropped 10% of error messages",
      "Turned ambiguous client requirements into Python and SQL automation for validated updates across code config and 12 database tables, saving 15 hrs/week of manual work",
      "Optimized language translation in JavaScript by batching API requests, cutting page load time from 3 sec to 400 ms",
    ],
    stories: ["integrations", "ai-agents", "analytics-dashboard", "faster-api", "missing-errors"],
  },
  {
    title: "Software Engineer Intern",
    org: "Mindex",
    dates: "Jan 2022 – Aug 2022",
    highlights: [
      "Shipped a billing system with Python, React, and TypeScript that automated 450 invoices/month",
      "Collaborated with 11 developers using Agile principles, conducting code reviews that uncovered and rectified a major bug preventing updates to 1M+ database records",
      "Integrated AWS Cognito authentication with C# and SQL, adding MFA and strict lockout rules",
      "Architected an event-driven AWS integration (Lambda, SNS, SQS) that isolated downstream outages, reducing failed user updates",
    ],
  },
];

export const education: Education[] = [
  {
    degree: "MS Computer Science",
    school: "Rochester Institute of Technology",
    dates: "Aug 2020 – Aug 2023",
    detail: "GPA 3.79/4.0",
  },
];

export const awards: Award[] = [
  {
    title: "3rd Place, AI-Native Talent Hunt Hackathon, SF Tech Week",
    date: "Oct 2026",
    story: "hackathon-3rd-place",
  },
  { title: "AWS Certified Developer – Associate" },
];
