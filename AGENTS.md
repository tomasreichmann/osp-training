# AGENTS.md - OSP Training App Collaboration Guide

## Mission
Build and iterate an OSP Academic Aptitude training web app that prioritizes:
- OSP-accurate scoring (`+1 / -0.33 / 0`)
- timed decision-making
- long-text comprehension training
- measurable progress
- external run-result collection to Google Sheets

## Product Constraints
- Keep behavior aligned with `REQUIREMENTS.md` and `docs/PRODUCT_SPEC.md`.
- Preserve deterministic scoring and timer logic.
- Do not introduce features that weaken exam-like conditions (e.g., unlimited hinting during timed runs).

## Source-of-Truth Files
- `REQUIREMENTS.md`
- `docs/PRODUCT_SPEC.md`
- `sources/difficulty-with-reading-and-understanding-long-text.md`
- `sources/answer-analysis.md`
- `sources/odpovedi.md`

## Implementation Priorities
1. Scoring engine and timer correctness.
2. Reader-focused practice UX with skip action.
3. Stats persistence and trend visualizations.
4. External logging: Google Apps Script -> Google Sheet (one row per completed run).
5. Phase scope discipline: verbal-only for MVP; next problematic area in phase 2.

## Coding Rules
- Use TypeScript for all app logic.
- Keep question content in JSON (no hardcoded content in components).
- Add tests for:
  - scoring edge cases
  - skip handling
  - WPM calculation
  - payload mapping for external export
- Avoid schema-breaking changes without updating docs.

## External Logging Rules
- Never block run completion on external logging failure.
- Queue failed submissions locally for retry.
- Include `runId` and timestamp on every payload.
- Keep payload fields backward-compatible once deployed.
- Do not add email/WhatsApp exporters in MVP.

## MVP Scope Guards
- Anonymous usage only.
- Single-student context only (no account system, no student roster).
- Czech-only UI/content for MVP.
- Overtime is allowed and tracked; no additional overtime penalty.

## Done Criteria for Feature PRs
- Feature is reflected in UI and persisted where required.
- Tests pass for changed logic.
- Docs updated if behavior or payload shape changes.
- No regression to scoring/timer parity.

## Decision Heuristics
- If in doubt, choose exam realism over convenience.
- If in doubt, choose simpler implementation that can be verified quickly.
- If in doubt, keep external logging robust but optional.
