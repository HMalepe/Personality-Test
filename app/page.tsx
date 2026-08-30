"use client";

import { useState } from "react";
import { questions, Energy } from "@/data/questions";
import { energies } from "@/data/energies";
import ProgressBar from "@/components/ProgressBar";
import EnergyCompass from "@/components/EnergyCompass";

type Stage = "intro" | "quiz" | "results";

interface Answer {
  questionId: number;
  letter: "a" | "b" | "c" | "d" | "other";
  energy: Energy | null;
  otherText?: string;
}

const EMPTY_SCORES: Record<Energy, number> = { ember: 0, amber: 0, sage: 0, slate: 0 };

export default function Home() {
  const [stage, setStage] = useState<Stage>("intro");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [otherDraft, setOtherDraft] = useState("");
  const [name, setName] = useState("");

  const current = questions[step];
  const currentAnswer = answers.find((a) => a.questionId === current?.id);

  function selectOption(letter: "a" | "b" | "c" | "d", energy: Energy) {
    setAnswers((prev) => {
      const next = prev.filter((a) => a.questionId !== current.id);
      return [...next, { questionId: current.id, letter, energy }];
    });
  }

  function selectOther(text: string) {
    setAnswers((prev) => {
      const next = prev.filter((a) => a.questionId !== current.id);
      return [...next, { questionId: current.id, letter: "other", energy: null, otherText: text }];
    });
  }

  function goNext() {
    if (step < questions.length - 1) {
      setOtherDraft(answers.find((a) => a.questionId === questions[step + 1]?.id)?.otherText ?? "");
      setStep((s) => s + 1);
    } else {
      setStage("results");
    }
  }

  function goBack() {
    if (step > 0) {
      setOtherDraft(answers.find((a) => a.questionId === questions[step - 1]?.id)?.otherText ?? "");
      setStep((s) => s - 1);
    }
  }

  function restart() {
    setAnswers([]);
    setStep(0);
    setOtherDraft("");
    setStage("intro");
  }

  const scores = answers.reduce<Record<Energy, number>>((acc, a) => {
    if (a.energy) acc[a.energy] += 1;
    return acc;
  }, { ...EMPTY_SCORES });

  const maxScore = Math.max(...Object.values(scores), 1);
  const ranked = (Object.keys(scores) as Energy[]).sort((a, b) => scores[b] - scores[a]);
  const [top, second] = ranked;

  return (
    <main className="min-h-screen flex flex-col items-center px-6 py-14 md:py-20">
      {stage === "intro" && (
        <div className="max-w-xl w-full flex flex-col items-center text-center gap-8 mt-8 md:mt-16">
          <span className="text-amber uppercase tracking-[0.3em] text-xs font-body">
            Energy Compass
          </span>
          <h1 className="font-display text-4xl md:text-5xl leading-tight text-parchment">
            Twenty-five questions.
            <br />
            <span className="italic text-muted">No wrong answers.</span>
          </h1>
          <p className="font-body text-muted text-base md:text-lg leading-relaxed max-w-md">
            This is a short, honest look at how you move through the world — how you
            decide, connect, and handle the moments that matter. Answer with your gut,
            not the version of yourself you'd like to be.
          </p>

          <div className="w-full max-w-xs">
            <label className="block text-xs uppercase tracking-widest text-muted font-body mb-2 text-left">
              What should we call you?
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="focus-ring w-full bg-surface border border-surface2 rounded-lg px-4 py-3 font-body text-parchment placeholder:text-muted/50 outline-none"
            />
          </div>

          <button
            onClick={() => setStage("quiz")}
            className="focus-ring bg-amber hover:bg-amber/90 transition-colors text-dusk font-body font-semibold px-8 py-3 rounded-full mt-2"
          >
            Begin
          </button>
          <p className="text-xs text-muted font-body">Takes about 5 minutes.</p>
        </div>
      )}

      {stage === "quiz" && current && (
        <div className="max-w-xl w-full flex flex-col gap-8 mt-6 md:mt-10">
          <ProgressBar current={step + 1} total={questions.length} />

          <h2 className="font-display text-2xl md:text-3xl leading-snug text-parchment">
            {current.prompt}
          </h2>

          <div className="flex flex-col gap-3">
            {current.options.map((opt) => {
              const selected = currentAnswer?.letter === opt.letter;
              return (
                <button
                  key={opt.letter}
                  onClick={() => selectOption(opt.letter, opt.energy)}
                  className={`focus-ring text-left rounded-xl border px-5 py-4 font-body transition-colors ${
                    selected
                      ? "border-amber bg-surface2 text-parchment"
                      : "border-surface2 bg-surface text-parchment/90 hover:border-muted"
                  }`}
                >
                  <span className="text-amber font-semibold mr-2">{opt.letter})</span>
                  {opt.text}
                </button>
              );
            })}

            <div
              className={`rounded-xl border px-5 py-4 font-body transition-colors ${
                currentAnswer?.letter === "other"
                  ? "border-amber bg-surface2"
                  : "border-surface2 bg-surface"
              }`}
            >
              <label className="text-muted text-sm italic block mb-2">
                other — write your own
              </label>
              <input
                value={currentAnswer?.letter === "other" ? currentAnswer.otherText ?? "" : otherDraft}
                onChange={(e) => {
                  setOtherDraft(e.target.value);
                  if (e.target.value.trim().length > 0) selectOther(e.target.value);
                }}
                placeholder="Type your own answer..."
                className="focus-ring w-full bg-transparent border-b border-surface2 py-1 text-parchment placeholder:text-muted/50 outline-none"
              />
            </div>
          </div>

          <div className="flex justify-between items-center mt-2">
            <button
              onClick={goBack}
              disabled={step === 0}
              className="focus-ring font-body text-muted disabled:opacity-30 hover:text-parchment transition-colors"
            >
              ← Back
            </button>
            <button
              onClick={goNext}
              disabled={!currentAnswer}
              className="focus-ring bg-amber disabled:bg-surface2 disabled:text-muted disabled:cursor-not-allowed hover:bg-amber/90 transition-colors text-dusk font-body font-semibold px-6 py-2.5 rounded-full"
            >
              {step === questions.length - 1 ? "See results" : "Next"}
            </button>
          </div>
        </div>
      )}

      {stage === "results" && (
        <div className="max-w-xl w-full flex flex-col items-center text-center gap-8 mt-4 md:mt-8">
          <span className="text-amber uppercase tracking-[0.3em] text-xs font-body">
            Your Result
          </span>
          <h1 className="font-display text-3xl md:text-4xl text-parchment leading-tight">
            {name ? `${name}, you` : "You"} lead with{" "}
            <span style={{ color: energies[top].hex }}>{energies[top].name}</span>
            {scores[second] > 0 && (
              <>
                {" "}and <span style={{ color: energies[second].hex }}>{energies[second].name}</span>
              </>
            )}
          </h1>

          <EnergyCompass scores={scores} max={maxScore} />

          <div className="w-full flex flex-col gap-4">
            {[top, second].map((energyKey) => (
              <div
                key={energyKey}
                className="text-left bg-surface border border-surface2 rounded-xl p-5"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: energies[energyKey].hex }}
                  />
                  <h3 className="font-display text-xl" style={{ color: energies[energyKey].hex }}>
                    {energies[energyKey].name}
                  </h3>
                  <span className="text-muted text-xs font-body ml-auto">
                    {scores[energyKey]} / {questions.length}
                  </span>
                </div>
                <p className="font-body text-parchment/90 text-sm leading-relaxed mb-3">
                  {energies[energyKey].description}
                </p>
                <p className="font-body text-muted text-sm leading-relaxed italic">
                  {energies[energyKey].inLove}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={restart}
            className="focus-ring text-muted hover:text-parchment font-body transition-colors mt-2 text-sm"
          >
            Start over
          </button>
        </div>
      )}
    </main>
  );
}
