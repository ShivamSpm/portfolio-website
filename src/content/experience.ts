// Experience timeline. Source of truth: docs/PLAN.md Section 6.5 (highlights from the Dec 2026 resume).
import type { Award, Education, Role } from "./types";

export const roles: Role[] = [
  {
    title: "Software Engineer",
    org: "Mindex",
    dates: "Oct 2023 – Jul 2026",
    highlights: [
      "Built an analytics dashboard for medical-equipment data using Python, React, TypeScript, SQL, and AWS (Lambda, API Gateway, and RDS), saving stakeholders 10+ hrs/week of analysis",
      "Led a team of 3 developers and collaborated with clients to deliver features across event-driven microservices using C#, Angular, AWS Lambda, and CloudFormation",
      "Developed AI agents that turn feature requests into Azure DevOps plans and draft code changes, with tracing and a 60-case Python eval set, reducing development time by 60%",
      "Replaced Entity Framework LINQ with SQL stored procedures and parallelized 3 database calls in C#, dropping production API response time from 22 min to 3 min",
      "Turned ambiguous client requirements into a Python and SQL tool that automates configuration updates across code and 12 database tables, saving 15 hrs/week",
      "Designed AI agent workflows using GitHub Copilot and MCP for multi-agent code review and automated task creation, cutting review time by 55%",
      "Owned end-to-end production logging with C#, AWS CloudWatch, and Datadog, fixing a gap that dropped 10% of error messages",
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
