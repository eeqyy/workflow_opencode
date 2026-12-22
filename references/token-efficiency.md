# Token Efficiency Rules

Apply these rules in every phase. Optimize input, processing, tool use, artifacts, and output.

## 1. Input

- Start from `docs/sdlc.md` if it exists and reuse recorded decisions.
- Inspect only files relevant to the current phase. Use targeted search instead of reading the whole repository.
- Never ask for information already recorded. Ask the minimum questions from the user.
- Keep command output short: filter errors, limit logs, and request only relevant lines.
- Batch independent reads when safe. Do not reread unchanged files.
- Do not load all phase files. Load only the current phase and a reference file when needed.

## 2. Processing

- Keep one phase active at a time.
- Use plain language and avoid unnecessary jargon.
- Do not restate history, repeat the artifact, or explain basics.
- Prefer the smallest sufficient plan and change.
- Reuse existing code, conventions, and patterns.

## 3. Tool use

- Prefer targeted search over broad reads.
- Run focused tests first. Run the broader suite only when needed.
- Limit build, test, and log output to the relevant lines.
- Avoid duplicate commands and unnecessary file creation.
- Do not dump large files or full diffs unless the user asks.

## 4. Artifacts

- Use one `docs/sdlc.md` per project by default.
- Create it with only the current phase section. Never prefill future phases.
- Add a new section only when its phase starts. Remove placeholder fields that are not used.
- Update only the relevant section.
- Record decisions, scope, acceptance criteria, blockers, and links only.
- Do not copy source code, logs, chat history, or long explanations.
- Link to separate files only when content is too large or visual.

## 5. Output

- Use the 6-line format in `SKILL.md` for each phase.
- No greetings, filler, or summaries of irrelevant work.
- Keep examples and explanations to the minimum needed.
- Stop once the gate result and next action are clear.
