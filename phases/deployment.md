# Phase 6 — Deployment

## Purpose

Release the app safely, with verification and a rollback path.

## Actions

- Confirm environment variables, configuration, and secrets.
- Build or publish to the release target.
- Run a smoke test on the deployed app.
- Define a simple rollback plan.
- Record short release notes.

## Artifact

Update `docs/sdlc.md` section `Deployment`.

## Required decisions

- Release target or version
- Smoke test result
- Rollback plan

## Gate

PASS when deployment succeeds and the smoke test passes.

## On FAIL

Rollback or fix the issue before retrying. Do not mark deployment complete.
