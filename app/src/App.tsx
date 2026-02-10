import { useEffect, useMemo, useState } from "react";
import { modules } from "./content/questions";
import type { Answer, FlatQuestion } from "./types";

const SCORE_CORRECT = 1;
const SCORE_WRONG = -0.33;

function flattenQuestions(): FlatQuestion[] {
  return modules.flatMap((module) =>
    module.questions.map((q) => ({
      ...q,
      moduleId: module.id,
      moduleTitle: module.title,
      passage: module.passage
    }))
  );
}

function formatSummary(answers: Answer[]): string {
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

  return [
    `Datum: ${new Date().toLocaleString("cs-CZ")}`,
    `Otázek: ${total}`,
    `Správně: ${correct}`,
    `Špatně: ${wrong}`,
    `Přeskočeno: ${skipped}`,
    `Netto skóre: ${net.toFixed(2)}`,
    `Průměrný čas/otázka: ${avgTime.toFixed(1)} s`,
    `Přesčas celkem: ${totalOvertime} s`,
    `Průměrné WPM: ${wpm}`
  ].join("\n");
}

export default function App() {
  const allQuestions = useMemo(() => flattenQuestions(), []);
  const [phase, setPhase] = useState<"start" | "test" | "result">("start");
  const [questionLimitSec, setQuestionLimitSec] = useState(75);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [questionStartedAt, setQuestionStartedAt] = useState<number>(0);
  const [now, setNow] = useState<number>(Date.now());
  const [copyFeedback, setCopyFeedback] = useState("");

  const current = allQuestions[index];
  const elapsedSec = questionStartedAt > 0 ? Math.floor((now - questionStartedAt) / 1000) : 0;
  const overtime = Math.max(0, elapsedSec - questionLimitSec);

  useEffect(() => {
    if (phase !== "test") {
      return;
    }
    const interval = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(interval);
  }, [phase]);

  function start() {
    setAnswers([]);
    setIndex(0);
    setSelected(null);
    setQuestionStartedAt(Date.now());
    setNow(Date.now());
    setCopyFeedback("");
    setPhase("test");
  }

  function pushAnswer(skipped: boolean) {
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

    if (index + 1 >= allQuestions.length) {
      const summary = formatSummary(nextAnswers);
      localStorage.setItem("osp-last-run", summary);
      setPhase("result");
      return;
    }

    setIndex((value) => value + 1);
    setSelected(null);
    setQuestionStartedAt(Date.now());
  }

  async function copySummary() {
    const summary = formatSummary(answers);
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
        <p className="mt-2 text-osp-muted">Verbalní část, skóre +1 / -0,33 / 0</p>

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
            onChange={(e) => setQuestionLimitSec(Math.max(30, Number(e.target.value || 75)))}
          />
          <div>
            <button
              className="mt-5 rounded-lg bg-osp-accent px-4 py-2 text-white"
              type="button"
              onClick={start}
            >
              Spustit test
            </button>
          </div>
        </section>
      </main>
    );
  }

  if (phase === "result") {
    const summary = formatSummary(answers);
    return (
      <main className="mx-auto max-w-4xl p-5">
        <h1 className="text-3xl font-bold">Výsledky</h1>
        <section className="mt-6 rounded-xl border border-emerald-200 bg-osp-card p-5">
          <pre className="whitespace-pre-wrap text-sm leading-7">{summary}</pre>
          <div className="mt-4 flex gap-3">
            <button className="rounded-lg bg-osp-accent px-4 py-2 text-white" type="button" onClick={copySummary}>
              Kopírovat souhrn
            </button>
            <button
              className="rounded-lg border border-emerald-300 px-4 py-2"
              type="button"
              onClick={() => setPhase("start")}
            >
              Nová zkouška
            </button>
          </div>
          {copyFeedback ? <p className="mt-3 text-sm text-osp-muted">{copyFeedback}</p> : null}
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl p-5">
      <div className="flex items-center justify-between gap-2 text-sm text-osp-muted">
        <span>
          Otázka {index + 1} z {allQuestions.length}
        </span>
        <span>
          Čas: {elapsedSec} s / cíl {questionLimitSec} s
          {overtime > 0 ? ` | přesčas +${overtime} s` : ""}
        </span>
      </div>

      <section className="mt-4 rounded-xl border border-emerald-200 bg-osp-card p-5">
        <h2 className="text-xl font-semibold">{current.moduleTitle}</h2>
        <article className="mt-4 rounded-lg border-l-4 border-osp-accent bg-emerald-50 p-4 leading-7">
          {current.passage}
        </article>

        <h3 className="mt-5 text-lg font-semibold">{current.text}</h3>
        <div className="mt-3 space-y-2">
          {current.options.map((option, optionIndex) => (
            <label
              key={option}
              className={`block cursor-pointer rounded-lg border px-3 py-2 ${
                selected === optionIndex ? "border-osp-accent bg-emerald-100" : "border-emerald-200 bg-white"
              }`}
            >
              <input
                className="mr-2"
                type="radio"
                name="answer"
                checked={selected === optionIndex}
                onChange={() => setSelected(optionIndex)}
              />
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
        </div>
      </section>
    </main>
  );
}

