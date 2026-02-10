# Product Spec - OSP Training App

## Product Intent
Train OSP Academic Aptitude performance with realistic timing, penalty-aware strategy, and measurable progress.

## Primary Users
- Single anonymous student preparing for OSP (self-study).

## Core User Stories
1. As a student, I want OSP-like scoring and timing so my practice matches exam pressure.
2. As a student, I want to skip uncertain questions strategically to avoid penalty traps.
3. As a student, I want to see WPM and comprehension outcomes together.
4. As a student, I want every finished run logged to Google Sheets for longitudinal tracking.

## Key Flows
### Flow A: Practice Run
1. Select module(s) and timer mode.
2. Read passage in reader view (focused, highlighted reading line/segment).
3. Answer or skip each question.
4. View end-of-run analytics and recommendations.
5. Auto-send result to Google Sheet endpoint.

### Flow B: Progress Review
1. Open dashboard.
2. Filter by module/date.
3. Inspect trend lines (net score, accuracy, skip rate, WPM).
4. Review weakest tags and suggested next drills.

## Module Definitions (Initial)
- Module 1: Long Text - History of Music (3 questions, implication-focused)
- Module 2: Comparative Analysis - Jordan Peterson texts (3 questions)
- Module 3: Inconsistent Sentence - Fossil Industry text (single mismatch selection)

## Phase Plan
- MVP: Verbal modules only (Modules 1-3).
- Phase 2: Next problematic area from source analysis (Data Sufficiency, then Percent/Ratio traps).

## Scoring and Metrics
- Per question:
  - correct `+1`
  - incorrect `-0.33`
  - skipped `0`
- Run-level metrics:
  - net score
  - accuracy = correct / attempted
  - skip rate = skipped / total
  - avg response time
  - avg WPM per passage
  - overtime seconds (per question and per run total)

## Technical Direction (MVP)
- Frontend: React + TypeScript + Tailwind
- Persistence:
  - local: `localStorage` for runs and settings
  - external: Google Apps Script endpoint -> Google Sheet
- Content:
  - `content/modules/*.json`
  - schema-validated at load

## External Logging Contract
POST payload:
```json
{
  "runId": "uuid",
  "timestamp": "ISO-8601",
  "moduleIds": ["music-history", "jordan-peterson"],
  "questionsTotal": 7,
  "correct": 4,
  "wrong": 2,
  "skipped": 1,
  "netScore": 3.34,
  "avgTimeSec": 72.4,
  "avgWpm": 185,
  "overtimeTotalSec": 97,
  "topicBreakdown": {
    "long-text-implication": {"correct": 2, "wrong": 1, "skipped": 0},
    "comparative-analysis": {"correct": 2, "wrong": 1, "skipped": 1}
  }
}
```

## Quality Gates
- Unit tests for scoring/timer/stat calculations.
- Integration test for run completion and payload creation.
- Manual check for mobile reader layout and timer visibility.

## Milestones
1. Baseline app shell + scoring engine.
2. Module rendering + timer/WPM.
3. Stats dashboard + local history.
4. Google Sheet export (one row per finished run).
5. Seed content and polish.
