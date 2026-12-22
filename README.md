# workflow_opencode

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A structured, token-efficient SDLC workflow skill for OpenCode. It guides an agent through seven phases, from problem framing to post-release monitoring, with clear gates and compact outputs.

## Structure

```text
workflow_opencode/
├── SKILL.md
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── CHANGELOG.md
├── phases/
│   ├── ideation.md
│   ├── planning.md
│   ├── modeling.md
│   ├── construction.md
│   ├── review.md
│   ├── deployment.md
│   └── monitoring.md
└── references/
    ├── token-efficiency.md
    └── sdlc-template.md
```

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

## Usage

Place this folder in the global OpenCode skills directory:

```text
~/.config/opencode/skills/workflow_opencode/
```

OpenCode discovers the skill automatically. Invoke it explicitly with `@workflow_opencode` or ask the agent to use the `workflow_opencode` skill.

## Design principles

- Keep a single lightweight project artifact at `docs/sdlc.md`.
- Load only the current phase file.
- Use a fixed 6-line report per phase.
- Reduce token use in input, processing, tool calls, artifacts, and output.
- Keep instructions clear, consistent, and reusable across different apps.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## License

This project is licensed under the [MIT License](LICENSE).
