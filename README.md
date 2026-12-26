# workflow_opencode

[![npm version](https://img.shields.io/npm/v/workflow-opencode.svg)](https://www.npmjs.com/package/workflow-opencode)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A structured, token-efficient SDLC workflow skill for OpenCode. It guides an agent through seven phases, from problem framing to post-release monitoring, with clear gates, reusable artifacts, and compact outputs.

## Highlights

- **Seven gated phases** — ideation, planning, modeling, construction, review, deployment, and monitoring.
- **Consistent output** — a fixed 6-line report per phase.
- **Lightweight artifact** — one `docs/sdlc.md` containing only active phase sections.
- **Token-efficient** — rules for input, processing, tool use, artifacts, and output.
- **Easy install** — npm/npx installer or manual git clone.

## Workflow

| Phase | Focus | Gate |
| --- | --- | --- |
| 1. Ideation & Problem Framing | Target user, problem, success metric | Problem and user are clear |
| 2. Planning | MVP, out-of-scope, priorities, acceptance criteria | Scope is realistic and testable |
| 3. Modeling & Design | Flow, data model, interfaces | Design can be implemented |
| 4. Construction | Working MVP increment and basic tests | Meets acceptance criteria |
| 5. Review & QA | Critical paths, errors, basic security | No critical issue remains |
| 6. Deployment | Release, smoke test, rollback | Deploy and smoke test succeed |
| 7. Monitoring & Iteration | Logs, feedback, backlog | Critical issues handled or planned |

If a phase fails, the workflow returns to the phase that can fix the root cause. Deployment is blocked until Review passes.

## Installation

### npm (recommended)

Requires Node.js 18 or newer.

Global install:

```bash
npx workflow-opencode@latest install
```

Or install the CLI globally:

```bash
npm install -g workflow-opencode
workflow-opencode install
```

Project-only install:

```bash
npx workflow-opencode@latest install --project
```

This copies the skill into `.opencode/skills/workflow_opencode/`.

To update the global skill, run:

```bash
npx workflow-opencode@latest install
```

### npx from GitHub

Install directly from the repository without the npm registry:

```bash
npx --yes github:eeqyy/workflow_opencode install
```

Project-only:

```bash
npx --yes github:eeqyy/workflow_opencode install --project
```

### Manual install (git clone)

Install globally:

```bash
mkdir -p ~/.config/opencode/skills
git clone https://github.com/eeqyy/workflow_opencode.git \
  ~/.config/opencode/skills/workflow_opencode
```

To update an existing installation:

```bash
git -C ~/.config/opencode/skills/workflow_opencode pull
```

Project-only install:

```bash
mkdir -p .opencode/skills
git clone https://github.com/eeqyy/workflow_opencode.git \
  .opencode/skills/workflow_opencode
```

## Activation

OpenCode discovers skills from the global and project skill directories automatically. The skill is loaded on demand when it is relevant or explicitly invoked.

Activate it explicitly with `@workflow_opencode` in a prompt:

```text
@workflow_opencode Plan and build a task management app for freelancers.
```

Or ask in natural language:

```text
Use the workflow_opencode skill to plan this app before we start coding.
```

If the skill does not appear in a running session, run `/reload` in OpenCode.

## Evaluation

A controlled comparison was run with isolated subagent sessions. Each pair used the same prompt: one baseline without the skill, and one treatment using `workflow_opencode`. The final numbers below reflect the tightened artifact rules.

### Test setup

- **Scenario 1 — Planning:** design a habit tracker app for students, from problem framing through MVP planning.
- **Scenario 2 — Review:** decide whether a Next.js todo app with a client-side API key, no tests, and optional login is ready to deploy.
- **Measurement:** output lines, words, and bytes. Output size is used as a proxy for token use; billing token usage was not measured.
- **Scope:** two scenarios and small sample size. This is a workflow comparison, not a full end-to-end app build benchmark.

### Results

| Scenario / metric | Without skill | With `workflow_opencode` | Change |
| --- | ---: | ---: | ---: |
| Planning — chat response | 100 lines · 1,234 words · 7,440 B | 13 lines · 148 words · 1,044 B | **-87% lines · -88% words · -86% bytes** |
| Planning — artifact | none | 33 lines · 707 words · 4,524 B | added `docs/sdlc.md` |
| Planning — total output | 1,234 words · 7,440 B | 855 words · 5,568 B | **-31% words · -25% bytes** |
| Review — chat response | 8 lines · 284 words · 1,694 B | 6 lines · 86 words · 558 B | **-25% lines · -70% words · -67% bytes** |
| Review — artifact | none | 8 lines · 117 words · 754 B | added `docs/sdlc.md` |
| Review — total output | 284 words · 1,694 B | 203 words · 1,312 B | **-29% words · -23% bytes** |

`B` = bytes. Total output includes the chat response plus `docs/sdlc.md`.

### Key findings

- **Consistent structure:** the skill always produced the same 6-line report and explicit `PASS`/`FAIL` gate.
- **Reusable decisions:** the skill created `docs/sdlc.md`, while the baseline left decisions only in chat.
- **Shorter chat:** planning responses were 88% shorter in words; review responses were 70% shorter.
- **Modest total reduction:** total output dropped less because details moved into the artifact rather than being discarded.
- **Correct gate behavior:** the review scenario failed the gate, blocked deployment, and routed fixes back to Phase 4.
- **Artifact discipline:** after tightening the rules, the planning artifact dropped from 77 to 33 lines and the review artifact from 55 to 8 lines.

## Project structure

```text
workflow_opencode/
├── SKILL.md
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── CHANGELOG.md
├── package.json
├── bin/
│   └── workflow-opencode.js
├── lib/
│   └── install.js
├── phases/
│   ├── ideation.md
│   ├── planning.md
│   ├── modeling.md
│   ├── construction.md
│   ├── review.md
│   ├── deployment.md
│   └── monitoring.md
├── references/
│   ├── token-efficiency.md
│   └── sdlc-template.md
└── test/
    └── install.test.js
```

## Design principles

- Keep a single lightweight project artifact at `docs/sdlc.md`, adding only sections for phases that have started.
- Load only the current phase file.
- Use a fixed 6-line report per phase.
- Reduce token use in input, processing, tool calls, artifacts, and output.
- Keep instructions clear, consistent, and reusable across different apps.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Contributors

Thanks to everyone who contributes to this project.

<a href="https://github.com/eeqyy/workflow_opencode/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=eeqyy/workflow_opencode" alt="Contributors" />
</a>

- [eeqyy](https://github.com/eeqyy) — creator and maintainer

## Acknowledgements

- [OpenCode](https://opencode.ai) — the agent platform and skill system this workflow is built for.
- [OpenCode Skills documentation](https://opencode.ai/docs/skills) — reference for skill structure, discovery, and invocation.
- Open source community conventions for licensing, changelogs, and contribution guides.

## Disclaimer

This is an independent community skill for OpenCode and is not affiliated with or endorsed by the OpenCode team.

## License

This project is licensed under the [MIT License](LICENSE).
