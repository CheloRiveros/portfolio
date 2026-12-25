---
title: "AI Agent Development Workflow"
role: "Senior Software Engineer"
company: "MACH"
timeline: "2026"
stack: ["Claude Code", "Agent skills", "GitHub Actions", "Jira", "Figma", "Jetpack Compose", "SwiftUI", "TypeScript", "Android emulator", "iOS simulator"]
summary: "Created an agentic workflow of 7 Claude Code skills plus CI that covers the whole development of a new app flow: from the Jira ticket and the Figma design, to UI components in Compose and SwiftUI, a backend pull request with tests, and QA on Android and iOS simulators."
impact: "Used by 2 teams: a new flow that took weeks now reaches a draft pull request in hours, and every flow is checked against its Figma design and acceptance criteria."
featured: true
order: 45
glance:
  problem: "Building a new SDK flow touched every layer, and most of the weeks went into handoffs: re-reading the same ticket and re-checking the same design."
  constraints: "Generated code goes to production apps, people must stay in charge of business logic, and results have to be checked against Figma and the acceptance criteria."
  decision: "Seven narrow skills in five stages, each with one input and one output artifact, with checks at every stage and a person reviewing the final PR."
  result: "Used by 2 teams: a new flow that took weeks now reaches a draft pull request in hours."
differently:
  - title: "Turn every hard rule into a check on day one"
    body: "Early on, the rules lived in prompts and standards files. In one quality test, all three generated backends broke the same three rules those files stated clearly. The fix was a plain script, no model involved, running as a CI check, and I kept repeating that move. Now any rule that matters becomes a deterministic check from the start, and the prompt only explains it."
  - title: "Measure cost in CI before setting budgets"
    body: "I set budget caps from local trials, and CI turned out far more expensive: one step cost about three times more there, mostly from re-reading a growing context. Per-turn logging came only after that. I'd log tokens and turns per run in CI first, and set caps from real numbers."
---

## The Problem

Building a new flow in our SDK, say a new payment step that partner banking apps render, touched every layer at once: the Jira ticket and its acceptance criteria, the Figma design, native UI components for Android and iOS, the Server-Driven UI contract that describes the screen, the backend that serves it, and finally manual QA on both platforms.

None of those steps was hard on its own. The cost was in the handoffs. Each one meant re-reading the same ticket, re-measuring the same design, and re-checking the same acceptance criteria by hand. A typical flow took weeks, and some took months, mostly spent waiting between steps or fixing drift between what the design said and what got built.

## The Idea

Most of that work is the same reading-and-translating, done over and over. An AI agent can do it well **if each step has a narrow job, a clear input, and a check at the end**. A single "build me this feature" prompt doesn't work. What works is a pipeline of small, specialised skills, where each one produces an artifact the next one consumes, and where a human reviews the result as a pull request.

## The Pipeline

The workflow is a set of 7 Claude Code skills organised in five stages, plus CI jobs that run the checks.

### 1. Readiness

Before anything is built, a readiness skill reads the Jira ticket and the Figma file and checks that the work is actually buildable: acceptance criteria present and testable, every screen in the ticket has a design, every design state (loading, error, empty) is covered. Gaps come back as questions for product and design, before anyone writes code.

### 2. UI components

Two skills turn Figma components into native code: one for **Jetpack Compose** and one for **SwiftUI**. They follow the design system's existing patterns rather than inventing new ones, and each generated component is compared back against its Figma frame.

### 3. Contract and renderer

Our SDK is server-driven, so a new component also needs a place in the shared UI contract and a renderer on each client. Two skills handle that: one adds the component to the contract, and one wires the renderers, so the backend can start sending the new screen without an app release.

### 4. Backend plan and implementation

A backend skill plans the flow in the BFF (which screens, which actions, which endpoints), implements the screen composition with tests, and opens a **draft pull request**. Business logic is left as clearly marked TODOs for an engineer: the agent builds the structure, people own the decisions.

### 5. Simulator QA

The last stage walks the new flow on **Android and iOS simulators** in CI, screen by screen, and checks it against the Figma design and the ticket's acceptance criteria. The pull request arrives with that evidence attached.

## Design Decisions

- **Many narrow skills over one big agent.** Each skill has one input and one output artifact. That makes failures obvious, keeps context small, and lets a team adopt one stage without adopting all of them.
- **The pull request is the interface.** Nothing merges without review. The agent's job is to get a correct, tested draft in front of a person fast, not to ship on its own.
- **Checks are part of every stage.** Readiness checks the inputs, components are compared to Figma, and QA checks behaviour against acceptance criteria. The workflow verifies its own work instead of trusting it.
- **Follow the codebase, don't reinvent it.** Skills are written to reuse existing design-system components and backend patterns, so the output looks like code the team would write.

## Results

- Used by **2 teams** so far.
- A new flow that used to take **weeks** now reaches a **draft pull request in hours**.
- Every flow is checked against its **Figma design** and its **acceptance criteria** before review.

## What's Next

Filling in more of the business logic the backend skill currently leaves as TODOs, and measuring the workflow end to end (time from ticket to merged PR, review rounds, QA findings) as more teams adopt it.
