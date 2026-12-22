# Changelog

All notable changes to this project are documented in this file.

## [1.1.0] - 2026-12-22

### Added

- npm package `workflow-opencode` with an installer CLI.
- Global and project-only installation through `npx workflow-opencode install`.
- Installer tests.

### Changed

- README now documents npm installation, activation, npx GitHub fallback, and evaluation results.
- Artifact instructions now create only the active phase section instead of copying empty future-phase sections.

## [1.0.0] - 2026-12-22

### Added

- Initial release of the `workflow_opencode` skill.
- Seven-phase SDLC workflow: ideation, planning, modeling, construction, review, deployment, and monitoring.
- Per-phase instruction files with gates and fallback rules.
- Token-efficiency guidelines covering input, processing, tool use, artifacts, and output.
- Starter SDLC artifact template.
- MIT license and contribution documentation.
