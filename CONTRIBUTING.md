# Contributing

Thanks for considering a contribution to `workflow_opencode`.

## How to contribute

1. Fork the repository.
2. Create a focused branch, for example `feat/improve-review-gate`.
3. Make your change and update related documentation.
4. Keep commits clear and small.
5. Open a pull request describing what changed and why.

## Guidelines

- Keep instructions clear, concise, and reusable across different apps.
- Keep the skill files in English.
- Preserve the existing structure unless a structural change is necessary.
- Do not add secrets, credentials, or private project information.
- Test the workflow on a small example when changing phase logic or output format.

## Development

Run the installer tests:

```bash
npm test
```

Check the npm package contents before publishing:

```bash
npm pack --dry-run
```

## Reporting issues

Open an issue with:

- What you tried to do.
- What happened.
- What you expected instead.
- A minimal example or suggestion, if possible.
