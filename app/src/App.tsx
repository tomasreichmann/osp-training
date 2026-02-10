import { useEffect, useMemo, useState } from "react";
import { modules } from "./content/questions";
import type { Answer, FlatQuestion, Module, ModuleStats } from "./types";

const SCORE_CORRECT = 1;
const SCORE_WRONG = -0.33;

const LAST_RUN_KEY = "osp-last-run";
const MODULE_STATS_KEY = "osp-module-stats-v1";

type RunStats = {
  total: number;
  correct: number;
  wrong: number;
  skipped: number;
  net: number;
  totalTime: number;
  totalOvertime: number;
  avgTime: number;
  wpm: number;
  moduleScores: Array<{ moduleId: string; score: number }>;
};

function shuffle<T>(items: T[]): T[] {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function flattenQuestions(selectedModules: Module[]): FlatQuestion[] {
  return selectedModules.flatMap((module) =>
    module.questions.map((q) => ({
      ...q,
      moduleId: module.id,
      moduleTitle: module.title,
      passage: module.passage
    }))
  );
}

function parseModuleStats(): ModuleStats {
  try {
    const raw = localStorage.getItem(MODULE_STATS_KEY);
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as ModuleStats;
    if (!parsed || typeof parsed !== "object") {
      return {};
    }
    return parsed;
  } catch {
    return {};
  }
}

function saveModuleStats(stats: ModuleStats): void {
  localStorage.setItem(MODULE_STATS_KEY, JSON.stringify(stats));
}

function scoreForPriority(moduleId: string, stats: ModuleStats): { tries: number; avgScore: number } {
  const current = stats[moduleId];
  if (!current || current.tries <= 0) {
    return { tries: 0, avgScore: 0 };
  }
  return { tries: current.tries, avgScore: current.totalScore / current.tries };
}

function pickModulesForRun(count: number, stats: ModuleStats): Module[] {
  const ranked = modules
    .map((module) => {
      const priority = scoreForPriority(module.id, stats);
      return {
        module,
        tries: priority.tries,
        avgScore: priority.avgScore,
        randomTie: Math.random()
      };
    })
    .sort((a, b) => {
      if (a.tries !== b.tries) {
        return a.tries - b.tries;
      }
      if (a.avgScore !== b.avgScore) {
        return a.avgScore - b.avgScore;
      }
      return a.randomTie - b.randomTie;
    });

  return ranked.slice(0, count).map((entry) => entry.module);
}

function calculateRunStats(answers: Answer[], selectedModuleIds: string[]): RunStats {
  const total = answers.length;
  const correct = answers.filter((a) => a.isCorrect).length;
  const wrong = answers.filter((a) => !a.isCorrect && !a.skipped).length;
  const skipped = answers.filter((a) => a.skipped).length;
  const net = answers.reduce((sum, a) => sum + a.score, 0);
  const totalTime = answers.reduce((sum, a) => sum + a.timeSec, 0);
  const totalOvertime = answers.reduce((sum, a) => sum + a.overtimeSec, 0);
  const totalWords = answers.reduce((sum, a) => sum + a.words, 0);
  const avgTime = total > 0 ? totalTime / total : 0;
  const wpm = Math.round((totalWords / Math.max(1, totalTime)) * 60);

  const scoreByModule = new Map<string, number>();
  for (const moduleId of selectedModuleIds) {
    scoreByModule.set(moduleId, 0);
  }
  for (const answer of answers) {
    scoreByModule.set(answer.moduleId, (scoreByModule.get(answer.moduleId) ?? 0) + answer.score);
  }

  const moduleScores = selectedModuleIds.map((moduleId) => ({
    moduleId,
    score: Number((scoreByModule.get(moduleId) ?? 0).toFixed(2))
  }));

  return {
    total,
    correct,
    wrong,
    skipped,
    net,
    totalTime,
    totalOvertime,
    avgTime,
    wpm,
    moduleScores
  };
}

function formatSummary(answers: Answer[], selectedModuleIds: string[]): string {
  const stats = calculateRunStats(answers, selectedModuleIds);
  const titleById = new Map(modules.map((module) => [module.id, module.title]));
  const moduleLines = stats.moduleScores.map((item) => {
    const title = titleById.get(item.moduleId) ?? item.moduleId;
    return `- ${title}: ${item.score.toFixed(2)}`;
  });

  return [
    `Datum: ${new Date().toLocaleString("cs-CZ")}`,
    `Modulů v testu: ${selectedModuleIds.length}`,
    `Otázek: ${stats.total}`,
    `Správně: ${stats.correct}`,
    `Špatně: ${stats.wrong}`,
    `Přeskočeno: ${stats.skipped}`,
    `Netto skóre: ${stats.net.toFixed(2)}`,
    `Průměrný čas/otázka: ${stats.avgTime.toFixed(1)} s`,
    `Přesčas celkem: ${stats.totalOvertime} s`,
    `Průměrné WPM: ${stats.wpm}`,
    "",
    "Skóre po modulech:",
    ...moduleLines
  ].join("\n");
}

function persistModuleStats(answers: Answer[], selectedModuleIds: string[]): void {
  const existing = parseModuleStats();
  const runStats = calculateRunStats(answers, selectedModuleIds);
  const nowIso = new Date().toISOString();

  for (const item of runStats.moduleScores) {
    const prev = existing[item.moduleId];
    if (!prev) {
      existing[item.moduleId] = {
        tries: 1,
        totalScore: item.score,
        scores: [item.score],
        lastCompletedAt: nowIso
      };
      continue;
    }

    const nextScores = [...prev.scores, item.score];
    existing[item.moduleId] = {
      tries: prev.tries + 1,
      totalScore: Number((prev.totalScore + item.score).toFixed(2)),
      scores: nextScores,
      lastCompletedAt: nowIso
    };
  }

  saveModuleStats(existing);
}

export default function App() {
  const [phase, setPhase] = useState<"start" | "test" | "result">("start");
  const [questionLimitSec, setQuestionLimitSec] = useState(75);
  const [moduleCount, setModuleCount] = useState(Math.min(5, modules.length));
  const [activeQuestions, setActiveQuestions] = useState<FlatQuestion[]>([]);
  const [selectedModuleIds, setSelectedModuleIds] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [questionStartedAt, setQuestionStartedAt] = useState<number>(0);
  const [now, setNow] = useState<number>(Date.now());
  const [copyFeedback, setCopyFeedback] = useState("");

  const current = activeQuestions[index];
  const elapsedSec = questionStartedAt > 0 ? Math.floor((now - questionStartedAt) / 1000) : 0;
  const overtime = Math.max(0, elapsedSec - questionLimitSec);
  const selectedModulesPreview = useMemo(
    () =>
      selectedModuleIds
        .map((moduleId) => modules.find((module) => module.id === moduleId)?.title ?? moduleId)
        .join(", "),
    [selectedModuleIds]
  );

  useEffect(() => {
    if (phase !== "test") {
      return;
    }
    const interval = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(interval);
  }, [phase]);

  function start() {
    const stats = parseModuleStats();
    const boundedModuleCount = Math.min(Math.max(1, moduleCount), modules.length);
    const pickedModules = pickModulesForRun(boundedModuleCount, stats);
    const orderedModules = shuffle(pickedModules);
    const pickedQuestions = flattenQuestions(orderedModules);

    setActiveQuestions(pickedQuestions);
    setSelectedModuleIds(orderedModules.map((module) => module.id));
    setAnswers([]);
    setIndex(0);
    setSelected(null);
    setQuestionStartedAt(Date.now());
    setNow(Date.now());
    setCopyFeedback("");
    setPhase("test");
  }

  function finish(nextAnswers: Answer[]) {
    const summary = formatSummary(nextAnswers, selectedModuleIds);
    localStorage.setItem(LAST_RUN_KEY, summary);
    persistModuleStats(nextAnswers, selectedModuleIds);
    setPhase("result");
  }

  function pushAnswer(skipped: boolean) {
    if (!current) {
      return;
    }

    const timeSec = Math.max(1, Math.round((Date.now() - questionStartedAt) / 1000));
    const overtimeSec = Math.max(0, timeSec - questionLimitSec);
    const isCorrect = !skipped && selected === current.correctOption;
    const score = skipped ? 0 : isCorrect ? SCORE_CORRECT : SCORE_WRONG;

    const record: Answer = {
      questionId: current.id,
      moduleId: current.moduleId,
      selectedOption: skipped ? null : selected,
      skipped,
      isCorrect,
      score,
      timeSec,
      overtimeSec,
      words: current.passage.split(/\s+/).length
    };

    const nextAnswers = [...answers, record];
    setAnswers(nextAnswers);

    if (index + 1 >= activeQuestions.length) {
      finish(nextAnswers);
      return;
    }

    setIndex((value) => value + 1);
    setSelected(null);
    setQuestionStartedAt(Date.now());
  }

  async function copySummary() {
    const summary = formatSummary(answers, selectedModuleIds);
    try {
      await navigator.clipboard.writeText(summary);
      setCopyFeedback("Souhrn byl zkopírován do schránky.");
    } catch {
      setCopyFeedback("Kopírování selhalo. Zkopírujte text ručně.");
    }
  }

  if (phase === "start") {
    return (
      <main className="mx-auto max-w-4xl p-5">
        <h1 className="text-3xl font-bold">OSP Trénink (lokální MVP)</h1>
        <p className="mt-2 text-osp-muted">Verbální část, skóre +1 / -0,33 / 0</p>

        <section className="mt-6 rounded-xl border border-emerald-200 bg-osp-card p-5">
          <h2 className="text-xl font-semibold">Začít test</h2>

          <label className="mt-4 block text-sm text-osp-muted" htmlFor="limitSec">
            Cílový čas na otázku (sekundy)
          </label>
          <input
            id="limitSec"
            className="mt-2 w-40 rounded-lg border border-emerald-300 bg-white px-3 py-2"
            type="number"
            min={30}
            max={180}
            value={questionLimitSec}
            onChange={(event) => setQuestionLimitSec(Math.max(30, Number(event.target.value || 75)))}
          />

          <label className="mt-4 block text-sm text-osp-muted" htmlFor="moduleCount">
            Počet modulů
          </label>
          <input
            id="moduleCount"
            className="mt-2 w-40 rounded-lg border border-emerald-300 bg-white px-3 py-2"
            type="number"
            min={1}
            max={modules.length}
            value={moduleCount}
            onChange={(event) => {
              const value = Number(event.target.value || 5);
              setModuleCount(Math.min(Math.max(1, value), modules.length));
            }}
          />
          <p className="mt-2 text-xs text-osp-muted">Dostupné moduly: {modules.length}</p>

          <div>
            <button className="mt-5 rounded-lg bg-osp-accent px-4 py-2 text-white" type="button" onClick={start}>
              Spustit test
            </button>
          </div>
        </section>
      </main>
    );
  }

  if (phase === "result") {
    const summary = formatSummary(answers, selectedModuleIds);
    return (
      <main className="mx-auto max-w-4xl p-5">
        <h1 className="text-3xl font-bold">Výsledky</h1>
        <section className="mt-6 rounded-xl border border-emerald-200 bg-osp-card p-5">
          <pre className="whitespace-pre-wrap text-sm leading-7">{summary}</pre>
          <div className="mt-4 flex gap-3">
            <button className="rounded-lg bg-osp-accent px-4 py-2 text-white" type="button" onClick={copySummary}>
              Kopírovat souhrn
            </button>
            <button className="rounded-lg border border-emerald-300 px-4 py-2" type="button" onClick={() => setPhase("start")}>
              Nová zkouška
            </button>
          </div>
          {copyFeedback ? <p className="mt-3 text-sm text-osp-muted">{copyFeedback}</p> : null}
        </section>
      </main>
    );
  }

  if (!current) {
    return (
      <main className="mx-auto max-w-4xl p-5">
        <h1 className="text-3xl font-bold">Chyba testu</h1>
        <p className="mt-2 text-osp-muted">Nebyla načtena žádná otázka. Vraťte se na start a spusťte test znovu.</p>
        <button className="mt-4 rounded-lg border border-emerald-300 px-4 py-2" type="button" onClick={() => setPhase("start")}>
          Zpět na start
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-osp-muted">
        <span>
          Otázka {index + 1} z {activeQuestions.length}
        </span>
        <span>
          Čas: {elapsedSec} s / cíl {questionLimitSec} s
          {overtime > 0 ? ` | přesčas +${overtime} s` : ""}
        </span>
      </div>
      {selectedModulesPreview ? <p className="mt-2 text-xs text-osp-muted">Vybrané moduly: {selectedModulesPreview}</p> : null}

      <section className="mt-4 rounded-xl border border-emerald-200 bg-osp-card p-5">
        <h2 className="text-xl font-semibold">{current.moduleTitle}</h2>
        <article className="mt-4 rounded-lg border-l-4 border-osp-accent bg-emerald-50 p-4 leading-7">{current.passage}</article>

        <h3 className="mt-5 text-lg font-semibold">{current.text}</h3>
        <div className="mt-3 space-y-2">
          {current.options.map((option, optionIndex) => (
            <label
              key={`${current.id}-${optionIndex}`}
              className={`block cursor-pointer rounded-lg border px-3 py-2 ${
                selected === optionIndex ? "border-osp-accent bg-emerald-100" : "border-emerald-200 bg-white"
              }`}
            >
              <input className="mr-2" type="radio" name="answer" checked={selected === optionIndex} onChange={() => setSelected(optionIndex)} />
              {option}
            </label>
          ))}
        </div>

        <div className="mt-5 flex gap-3">
          <button className="rounded-lg border border-emerald-300 px-4 py-2" type="button" onClick={() => pushAnswer(true)}>
            Přeskočit (0)
          </button>
          <button
            className="rounded-lg bg-osp-accent px-4 py-2 text-white"
            type="button"
            onClick={() => {
              if (selected === null) {
                window.alert("Vyberte odpověď nebo stiskněte Přeskočit.");
                return;
              }
              pushAnswer(false);
            }}
          >
            Potvrdit
          </button>
          <button
            className="ml-auto rounded-lg border border-red-300 px-4 py-2 text-red-700"
            type="button"
            onClick={() => finish(answers)}
          >
            Ukončit test
          </button>
        </div>
      </section>
    </main>
  );
}
