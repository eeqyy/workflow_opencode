---
name: workflow_opencode
description: Structured, token-efficient SDLC workflow for building apps from idea to release, with phase gates, compact output, and lightweight artifacts.
---

# workflow_opencode

A structured Software Development Life Cycle (SDLC) workflow for building apps and large features. It keeps the process consistent across projects and reduces token use in input, processing, tool use, and output.

## When to use

Use this skill when the user wants to:

- Build a new app or major feature.
- Plan work across ideation, planning, design, build, review, and deployment.
- Resume or audit an existing project using a consistent SDLC workflow.

Do not load every phase file at once. Read only the file for the current phase.

## Core rules

1. Work through the phases in order unless a gate sends you back.
2. Do not skip a gate. If a gate fails, fix the issue or return to the relevant phase.
3. Keep one concise artifact per project: `docs/sdlc.md`. Update only the relevant section.
4. Store details in the artifact, not in the conversation. The chat response is only a compact summary.
5. Use the smallest sufficient context, tool output, and response. Follow `references/token-efficiency.md`.

## Workflow

1. Ideation & Problem Framing -> `phases/ideation.md`
2. Planning -> `phases/planning.md`
3. Modeling & Design -> `phases/modeling.md`
4. Construction -> `phases/construction.md`
5. Review & QA -> `phases/review.md`
6. Deployment -> `phases/deployment.md`
7. Monitoring & Iteration -> `phases/monitoring.md`

After each phase, output the compact report below.

## Required output format

Use exactly these labels. Maximum 6 lines total.

```text
[Phase N — Name] Result: <1 sentence>
Artifact: <path#section or none>
Decisions: <up to 3 short items>
Blockers: <1 short item or none>
Gate: PASS|FAIL — <short reason>
Next: <phase or action>
```

Do not add greetings, filler, or a long explanation.

## Artifact

- Default location: `docs/sdlc.md`.
- If the project already has a documentation location, use it.
- Copy only the current phase section from `references/sdlc-template.md` when that section does not exist yet.
- Add a section only when its phase starts or completes. Never prefill future phases or leave empty phase headings.
- Remove unused placeholder fields from the section you fill.
- Record decisions, scope, acceptance criteria, blockers, and links only. Do not copy code, logs, chat history, or long explanations.
- Create a separate file only when content is too large for one file, and link it from `docs/sdlc.md`.

## Loop rules

- User or requirements problem -> Phase 1 or 2.
- Flow, design, or data model problem -> Phase 3.
- Implementation bug -> Phase 4.
- Quality, security, or performance problem -> Phase 4, then Phase 5.
- Never deploy if the Review gate is FAIL.

## Supporting files

- `phases/` contains one instruction file per phase.
- `references/token-efficiency.md` defines token-saving rules for input, processing, tools, artifacts, and output.
- `references/sdlc-template.md` is the starter structure for `docs/sdlc.md`.
- `README.md` explains the skill for human readers.
