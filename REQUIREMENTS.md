# OSP Academic Aptitude Trainer - Requirements

## 1) Goal
Build a web app to train for the OSP Academic Aptitude Test, starting with verbal long-text logic in MVP, and then expanding to the next most problematic area in phase 2, while tracking progress over time.

## 2) Source Analysis Summary (`sources/`)
- `difficulty-with-reading-and-understanding-long-text.md`
  - Core training need: long reading, inference, inconsistency detection, comparative analysis.
  - Required scoring: correct `+1`, wrong `-0.33`, skip `0`.
  - Required mechanics: strict timer, WPM tracking, skip option.
  - Suggested starter modules:
    - History of Music (3 questions)
    - Jordan Peterson comparison (3 questions)
    - Fossil Industry inconsistent sentence
- `answer-analysis.md` and `odpovedi.md`
  - Weak areas: data sufficiency, percent/ratio traps, multistep table calculations, selected logic puzzle deductions.
  - Indicates both accuracy and strategy issues (when to skip vs answer).
- `OSP_NSZ_2025_2026_T3_varianta_A.pdf`, `zaznamovy-arch.jpeg`
  - Exam artifacts exist and should be used as content references where legally allowed.

## 3) Product Scope
### In scope (MVP)
- Practice sessions for verbal long-text tasks only.
- OSP-style scoring model:
  - Correct: `+1`
  - Incorrect: `-0.33`
  - Skipped: `0`
- Timer modes:
  - Per-question timer default 60-90s.
  - Optional section timer mode (e.g., 35 minutes for verbal block).
  - Overtime is allowed and does not apply extra score penalty.
- WPM measurement per passage.
- Statistics dashboard:
  - Accuracy, net score, skip rate, avg response time, WPM trend.
  - Overtime metrics (time over benchmark per question/run).
  - Topic/module breakdown.
- External result capture/export after each completed run:
  - Google Sheets logging only (single external destination for MVP).
- Content management via JSON files for modules/questions.
- Anonymous usage only (no authentication, no student identity management).

### Out of scope (MVP)
- Full scan/OCR ingestion pipeline for arbitrary PDFs/images.
- Adaptive AI-generated questions.
- Native mobile apps.
- User accounts and multi-student tracking.
- Email and WhatsApp exports.

## 4) Functional Requirements
1. User can start a test run from selected module(s).
2. App enforces timer and scoring in real-time.
3. User can answer, skip, and navigate next question.
4. On run completion, app shows:
   - Raw score, net score, correct/wrong/skip counts
   - WPM stats
   - Topic-level breakdown
5. App saves local run history in browser storage.
6. App sends run results externally to configured destination(s):
   - HTTP POST to Google Apps Script endpoint writing to Google Sheet.
   - Each finished run adds exactly one row with date/time and run stats.
7. App can filter stats by date range and module.

## 5) Non-Functional Requirements
- Fast load on desktop/mobile browsers.
- Responsive UI with distraction-free reader mode.
- Czech text rendering support.
- Deterministic scoring logic covered by tests.
- Privacy-first default: no third-party analytics required.

## 6) External Results Collection - Recommended Design
### Primary (simplest robust): Google Sheet via Apps Script Web App
- User creates a Google Sheet with columns:
  - `timestamp`, `run_id`, `module`, `questions_total`, `correct`, `wrong`, `skipped`, `net_score`, `avg_time_sec`, `avg_wpm`, `overtime_total_sec`, `topic_breakdown_json`
- Deploy Google Apps Script as Web App endpoint.
- App posts JSON payload on run completion.
- Retry queue in local storage if offline/error.

## 7) Data Model (minimum)
- `Question`: id, moduleId, prompt, options, correctOption, explanation, tags, expectedSeconds
- `Passage`: id, text, wordCount, highlightMode
- `Run`: id, startedAt, completedAt, items[], totals, wpmStats
- `RunItem`: questionId, selectedOption|null, skipped(bool), timeSec, targetTimeSec, overtimeSec, isCorrect

## 8) Acceptance Criteria (MVP)
- Scoring matches OSP model exactly for all answer states.
- Timer auto-advances/locks according to configured behavior.
- WPM displayed and persisted per run.
- At least 3 starter modules implemented from source notes.
- Dashboard shows trend over multiple runs.
- Successful external logging to Google Sheet for completed runs.
- Overtime is visible in results and stored in run history.

## 9) Risks and Mitigations
- Risk: content copyright restrictions from official materials.
  - Mitigation: use paraphrased or licensed practice text where needed.
- Risk: endpoint failure for external logging.
  - Mitigation: local retry queue.
- Risk: overfocus on one subskill.
  - Mitigation: configurable module mix and targeted weak-area practice.
