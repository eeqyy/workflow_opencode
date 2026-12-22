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
