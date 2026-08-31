"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { questions, Energy, Letter } from "@/data/questions";
import { energies } from "@/data/energies";
import { methodology } from "@/data/methodology";
import ProgressBar from "@/components/ProgressBar";
import EnergyCompass from "@/components/EnergyCompass";
import ShareCard from "@/components/ShareCard";
import ThemeToggle from "@/components/ThemeToggle";
import { ChevronLeftIcon, ChevronRightIcon, EnergyIcon } from "@/components/icons";

type Stage = "intro" | "quiz" | "results";

interface Answer {
  questionId: number;
  mostLetter: Letter | "other";
  mostEnergy: Energy | null;
  otherText?: string;
  leastLetter?: Letter;
  leastEnergy?: Energy;
}

const EMPTY_SCORES: Record<Energy, number> = { ember: 0, amber: 0, sage: 0, slate: 0 };

const fade = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
};

function Emblem() {
  return (
    <svg width="40" height="40" viewBox="0 0 32 32" className="drop-shadow-lg">
      <rect width="32" height="32" rx="9" fill="var(--surface-strong)" stroke="var(--border-strong)" />
      <polygon points="16,7 25,16 16,25 7,16" fill="none" stroke="#D1A054" strokeWidth="2" />
      <circle cx="16" cy="10" r="2" fill="#C4623E" />
      <circle cx="22" cy="16" r="2" fill="#D1A054" />
      <circle cx="16" cy="22" r="2" fill="#5B7A5E" />
      <circle cx="10" cy="16" r="2" fill="#5C7AA6" />
    </svg>
  );
}

export default function Home() {
  const [stage, setStage] = useState<Stage>("intro");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [otherDraft, setOtherDraft] = useState("");
  const [name, setName] = useState("");
  const [showMethod, setShowMethod] = useState(false);

  const current = questions[step];
  const currentAnswer = answers.find((a) => a.questionId === current?.id);

  function setAnswer(next: Answer) {
    setAnswers((prev) => [...prev.filter((a) => a.questionId !== current.id), next]);
  }

  function selectMost(letter: Letter, energy: Energy) {
    setAnswer({ questionId: current.id, mostLetter: letter, mostEnergy: energy });
  }

  function selectOther(text: string) {
    setAnswer({ questionId: current.id, mostLetter: "other", mostEnergy: null, otherText: text });
  }

  function selectLeast(letter: Letter, energy: Energy) {
    if (!currentAnswer || currentAnswer.mostLetter === "other") return;
    setAnswer({ ...currentAnswer, leastLetter: letter, leastEnergy: energy });
  }

  const canAdvance =
    !!currentAnswer && (currentAnswer.mostLetter === "other" || !!currentAnswer.leastLetter);

  function goNext() {
    if (!canAdvance) return;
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

  const scores = answers.reduce<Record<Energy, number>>(
    (acc, a) => {
      if (a.mostEnergy) acc[a.mostEnergy] += 1;
      if (a.leastEnergy) acc[a.leastEnergy] -= 1;
      return acc;
    },
    { ...EMPTY_SCORES }
  );

  const ranked = (Object.keys(scores) as Energy[]).sort((a, b) => scores[b] - scores[a]);
  const [top, second] = ranked;

  return (
    <main className="min-h-screen flex flex-col items-center px-5 py-10 md:py-16 pb-44">
      <div className="fixed top-5 right-5 z-40">
        <ThemeToggle />
      </div>

      <AnimatePresence mode="wait">
        {stage === "intro" && (
          <motion.div
            key="intro"
            {...fade}
            className="glass-strong max-w-xl w-full flex flex-col items-center text-center gap-7 mt-8 md:mt-16 rounded-[32px] p-8 md:p-12"
          >
            <Emblem />
            <span className="text-amber uppercase tracking-[0.3em] text-xs font-body">Energy Compass</span>
            <h1 className="font-display text-4xl md:text-5xl leading-tight text-parchment">
              Twenty-five questions.
              <br />
              <span className="italic text-muted">No wrong answers.</span>
            </h1>
            <p className="font-body text-muted text-base md:text-lg leading-relaxed max-w-md">
              This is a short, honest look at how you move through the world — how you decide, connect, and
              handle the moments that matter. Answer with your gut, not the version of yourself you'd like to be.
            </p>
            <p className="font-body text-muted/70 text-sm leading-relaxed max-w-md">
              For each question you'll pick the answer that's <em>most</em> like you, then the one that's{" "}
              <em>least</em> like you — the same forced-choice format real behavioral-style assessments use, and
              harder to answer with the "right" answer instead of the true one.
            </p>

            <div className="w-full max-w-xs">
              <label className="block text-xs uppercase tracking-widest text-muted font-body mb-2 text-left">
                What should we call you?
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="focus-ring glass w-full rounded-2xl px-4 py-3 font-body text-parchment placeholder:text-muted/50 outline-none"
              />
            </div>

            <button
              onClick={() => setStage("quiz")}
              className="focus-ring glossy group flex items-center gap-1.5 bg-gradient-to-b from-[#e3b568] to-[#c4623e] text-dusk font-body font-semibold px-8 py-3.5 rounded-full mt-2 active:scale-95 transition-transform duration-150"
            >
              Begin
              <ChevronRightIcon size={16} className="transition-transform group-hover:translate-x-0.5" />
            </button>
            <p className="text-xs text-muted font-body">Takes about 6 minutes.</p>

            <button
              onClick={() => setShowMethod((v) => !v)}
              className="focus-ring text-xs text-muted/70 hover:text-muted font-body underline underline-offset-4 mt-4"
            >
              {showMethod ? "Hide" : "Where this comes from"}
            </button>
            {showMethod && (
              <motion.div
                {...fade}
                className="glass text-left rounded-2xl p-5 text-sm text-muted leading-relaxed font-body flex flex-col gap-3"
              >
                <p>{methodology.lineage}</p>
                <p>{methodology.scoring}</p>
                <p className="italic text-muted/70">{methodology.disclaimer}</p>
              </motion.div>
            )}
          </motion.div>
        )}

        {stage === "quiz" && current && (
          <motion.div key={`quiz-${step}`} {...fade} className="max-w-xl w-full flex flex-col gap-7 mt-6 md:mt-10">
            <ProgressBar current={step + 1} total={questions.length} />

            <div className="glass-strong rounded-[28px] p-6 md:p-8 flex flex-col gap-6">
              <h2 className="font-display text-2xl md:text-3xl leading-snug text-parchment">{current.prompt}</h2>

              <div className="flex flex-col gap-2">
                <span className="text-xs uppercase tracking-widest text-amber font-body">Most like you</span>
                <div className="flex flex-col gap-3">
                  {current.options.map((opt) => {
                    const selected = currentAnswer?.mostLetter === opt.letter;
                    return (
                      <button
                        key={opt.letter}
                        onClick={() => selectMost(opt.letter, opt.energy)}
                        className={`focus-ring text-left rounded-2xl border px-5 py-4 font-body transition-all ${
                          selected
                            ? "border-amber bg-amber/10 text-parchment shadow-[0_0_0_1px_rgba(209,160,84,0.4),0_8px_24px_-8px_rgba(209,160,84,0.5)]"
                            : "glass text-parchment/90 hover:border-muted"
                        }`}
                      >
                        <span className="text-amber font-semibold mr-2">{opt.letter})</span>
                        {opt.text}
                      </button>
                    );
                  })}

                  <div
                    className={`rounded-2xl border px-5 py-4 font-body transition-all ${
                      currentAnswer?.mostLetter === "other" ? "border-amber bg-amber/10" : "glass"
                    }`}
                  >
                    <label className="text-muted text-sm italic block mb-2">other — write your own</label>
                    <input
                      value={currentAnswer?.mostLetter === "other" ? currentAnswer.otherText ?? "" : otherDraft}
                      onChange={(e) => {
                        setOtherDraft(e.target.value);
                        if (e.target.value.trim().length > 0) selectOther(e.target.value);
                      }}
                      placeholder="Type your own answer..."
                      className="focus-ring w-full bg-transparent border-b border-[var(--border-strong)] py-1 text-parchment placeholder:text-muted/50 outline-none"
                    />
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {currentAnswer && currentAnswer.mostLetter !== "other" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-2 overflow-hidden"
                  >
                    <span className="text-xs uppercase tracking-widest text-muted font-body pt-1">
                      ...and least like you
                    </span>
                    <div className="flex flex-col gap-3">
                      {current.options
                        .filter((opt) => opt.letter !== currentAnswer.mostLetter)
                        .map((opt) => {
                          const selected = currentAnswer.leastLetter === opt.letter;
                          return (
                            <button
                              key={opt.letter}
                              onClick={() => selectLeast(opt.letter, opt.energy)}
                              className={`focus-ring text-left rounded-2xl border px-5 py-4 font-body transition-all ${
                                selected
                                  ? "border-slate bg-slate/10 text-parchment shadow-[0_0_0_1px_rgba(92,122,166,0.4),0_8px_24px_-8px_rgba(92,122,166,0.5)]"
                                  : "glass text-parchment/70 hover:border-muted"
                              }`}
                            >
                              <span className="text-slate font-semibold mr-2">{opt.letter})</span>
                              {opt.text}
                            </button>
                          );
                        })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}

        {stage === "results" && (
          <motion.div key="results" {...fade} className="max-w-xl w-full flex flex-col items-center text-center gap-8 mt-4 md:mt-8">
            <span className="text-amber uppercase tracking-[0.3em] text-xs font-body">Your Result</span>
            <h1 className="font-display text-3xl md:text-4xl text-parchment leading-tight">
              {name ? `${name}, you` : "You"} lead with <span style={{ color: energies[top].hex }}>{energies[top].name}</span>
              {scores[second] > 0 && (
                <>
                  {" "}
                  and <span style={{ color: energies[second].hex }}>{energies[second].name}</span>
                </>
              )}
            </h1>

            <div className="glass-strong rounded-[32px] p-6 md:p-8 w-full flex flex-col items-center gap-6">
              <EnergyCompass scores={scores} totalQuestions={questions.length} />

              <div className="w-full flex flex-col gap-2">
                {ranked.map((energyKey, i) => {
                  const value = scores[energyKey];
                  const pct = Math.round(((value + questions.length) / (2 * questions.length)) * 100);
                  return (
                    <motion.div
                      key={energyKey}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.9 + i * 0.08 }}
                      className="flex items-center gap-3 text-left"
                    >
                      <span
                        className="flex items-center justify-center w-7 h-7 rounded-full shrink-0"
                        style={{ backgroundColor: `${energies[energyKey].hex}22`, color: energies[energyKey].hex }}
                      >
                        <EnergyIcon energy={energyKey} size={14} />
                      </span>
                      <span className="text-xs font-body w-12 shrink-0" style={{ color: energies[energyKey].hex }}>
                        {energies[energyKey].name}
                      </span>
                      <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "var(--surface-strong)" }}>
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: energies[energyKey].hex }}
                          initial={{ width: "0%" }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.95 + i * 0.08 }}
                        />
                      </div>
                      <span className="text-xs text-muted font-body w-8 text-right">
                        {value > 0 ? `+${value}` : value}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.5 }}
              className="w-full flex flex-col gap-4"
            >
              {[top, second].map((energyKey) => (
                <div key={energyKey} className="glass-strong text-left rounded-[24px] p-5">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span
                      className="flex items-center justify-center w-8 h-8 rounded-full shrink-0"
                      style={{ backgroundColor: `${energies[energyKey].hex}22`, color: energies[energyKey].hex }}
                    >
                      <EnergyIcon energy={energyKey} size={16} />
                    </span>
                    <h3 className="font-display text-xl" style={{ color: energies[energyKey].hex }}>
                      {energies[energyKey].name}
                    </h3>
                    <span className="text-muted text-xs font-body ml-auto">net {scores[energyKey]}</span>
                  </div>
                  <p className="font-body text-parchment/90 text-sm leading-relaxed mb-3">
                    {energies[energyKey].description}
                  </p>
                  <p className="font-body text-muted text-sm leading-relaxed italic">{energies[energyKey].inLove}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.8 }}
              className="glass-strong w-full flex flex-col items-center gap-4 rounded-[28px] p-6"
            >
              <span className="text-xs uppercase tracking-widest text-muted font-body">Save or share it</span>
              <ShareCard name={name} ranked={ranked} scores={scores} totalQuestions={questions.length} />
            </motion.div>

            <button
              onClick={() => setShowMethod((v) => !v)}
              className="focus-ring text-xs text-muted/70 hover:text-muted font-body underline underline-offset-4"
            >
              {showMethod ? "Hide" : "How this was scored"}
            </button>
            {showMethod && (
              <motion.div
                {...fade}
                className="glass text-left rounded-2xl p-5 text-sm text-muted leading-relaxed font-body flex flex-col gap-3"
              >
                <p>{methodology.lineage}</p>
                <p>{methodology.scoring}</p>
                <p className="italic text-muted/70">{methodology.disclaimer}</p>
              </motion.div>
            )}

            <button
              onClick={restart}
              className="focus-ring glass text-muted hover:text-parchment font-body transition-colors mt-2 text-sm px-5 py-2.5 rounded-full"
            >
              Start over
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {stage === "quiz" && current && (
        <div className="fixed bottom-0 left-0 right-0 z-30 flex justify-center px-5 pb-5 pt-8 pointer-events-none">
          <div className="glass-strong pointer-events-auto max-w-xl w-full rounded-full flex items-center justify-between gap-4 px-3 py-3">
            <button
              onClick={goBack}
              disabled={step === 0}
              aria-label="Previous question"
              className="focus-ring flex items-center justify-center w-11 h-11 rounded-full glass disabled:opacity-30 text-parchment hover:border-muted transition-all active:scale-95"
            >
              <ChevronLeftIcon />
            </button>
            <span className="text-xs text-muted font-body hidden sm:block">
              {step + 1} / {questions.length}
            </span>
            <button
              onClick={goNext}
              disabled={!canAdvance}
              className="focus-ring glossy flex items-center gap-1 bg-gradient-to-b from-[#e3b568] to-[#c4623e] disabled:from-transparent disabled:to-transparent disabled:bg-[var(--surface-strong)] disabled:text-muted disabled:shadow-none disabled:cursor-not-allowed text-dusk font-body font-semibold px-6 py-3 rounded-full active:scale-95 transition-transform duration-150"
            >
              {step === questions.length - 1 ? "See results" : "Next"}
              <ChevronRightIcon size={16} />
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
