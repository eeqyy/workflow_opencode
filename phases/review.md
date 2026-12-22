# Phase 5 — Review & QA

## Purpose

Decide whether the build is ready to deploy.

## Actions

- Test the critical user paths.
- Check error handling and important edge cases.
- Check basic security: secrets, environment variables, validation, and authentication where relevant.
- Record only critical issues and their severity.

## Artifact

Update `docs/sdlc.md` section `Review & QA`.

## Required decisions

- PASS or FAIL
- Critical issues, if any
- Required fixes, if any

## Gate

PASS only when all of the following are true:

- Core flows match the acceptance criteria.
- No critical bug remains.
- Basic error handling works.
- Basic security checks pass.

Do not print the full checklist unless the user asks. Report the result and any critical issues.

## On FAIL

Return to the source phase. Re-run Review after fixes.
