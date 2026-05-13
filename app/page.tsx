"use client";

import { useState } from "react";
import { drawThreeCards, type DrawnCard } from "@/lib/tarot-deck";

type Stage = "ask" | "drawing" | "revealed";

const SAMPLE_QUESTIONS = [
  "Does my crush feel the same way?",
  "Will my ex come back?",
  "Is this relationship worth saving?",
  "When will I meet my soulmate?",
  "What is he/she really thinking about me?",
];

export default function Home() {
  const [question, setQuestion] = useState("");
  const [stage, setStage] = useState<Stage>("ask");
  const [cards, setCards] = useState<DrawnCard[]>([]);
  const [flipped, setFlipped] = useState<boolean[]>([false, false, false]);
  const [reading, setReading] = useState("");
  const [error, setError] = useState("");
  const [loadingReading, setLoadingReading] = useState(false);

  async function handleDraw() {
    const q = question.trim();
    if (!q) {
      setError("Whisper your question to the cards first.");
      return;
    }
    setError("");
    setReading("");
    const drawn = drawThreeCards();
    setCards(drawn);
    setFlipped([false, false, false]);
    setStage("drawing");

    [0, 1, 2].forEach((i) => {
      setTimeout(() => {
        setFlipped((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, 600 + i * 700);
    });

    setTimeout(async () => {
      setLoadingReading(true);
      try {
        const res = await fetch("/api/reading", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: q, cards: drawn }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "The cards are silent right now. Try again.");
        } else {
          setReading(data.reading);
        }
      } catch {
        setError("Connection to the spirit world failed. Try again.");
      } finally {
        setLoadingReading(false);
        setStage("revealed");
      }
    }, 600 + 3 * 700 + 400);
  }

  function reset() {
    setStage("ask");
    setCards([]);
    setFlipped([false, false, false]);
    setReading("");
    setError("");
    setQuestion("");
  }

  return (
    <main className="flex-1 flex flex-col items-center px-5 py-12 sm:py-16">
      <header className="text-center max-w-2xl mb-10 sm:mb-14">
        <div className="text-5xl sm:text-6xl mb-4 float-soft pulse-glow">✦</div>
        <h1 className="font-mystic text-4xl sm:text-6xl font-semibold gold-text mb-3">
          Velvet Tarot
        </h1>
        <p className="font-mystic text-lg sm:text-xl text-parchment-dim italic">
          Ask the cards anything about your heart.
        </p>
        <p className="mt-3 text-sm text-parchment-dim/80">
          A free AI-guided love reading — drawn in seconds, written just for you.
        </p>
      </header>

      {stage === "ask" && (
        <section className="w-full max-w-xl fade-up">
          <label className="block font-mystic text-xl text-gold-soft mb-3">
            What does your heart want to know?
          </label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. Does he still think about me?"
            rows={3}
            maxLength={400}
            className="w-full rounded-xl bg-night-2/60 border border-gold/30 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30 px-4 py-3 text-parchment placeholder:text-parchment-dim/40 font-mystic text-lg resize-none"
          />

          <div className="mt-4 flex flex-wrap gap-2">
            {SAMPLE_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => setQuestion(q)}
                className="text-xs sm:text-sm text-parchment-dim/80 hover:text-gold border border-gold/20 hover:border-gold/60 rounded-full px-3 py-1.5 transition"
              >
                {q}
              </button>
            ))}
          </div>

          {error && (
            <p className="mt-4 text-rose-300 text-sm italic">{error}</p>
          )}

          <button
            onClick={handleDraw}
            className="mt-6 w-full font-mystic text-xl tracking-wide bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-night font-semibold rounded-xl py-4 hover:brightness-110 hover:scale-[1.01] active:scale-[0.99] transition shadow-lg shadow-amber-500/20"
          >
            ✦ Reveal the Cards ✦
          </button>

          <p className="mt-4 text-center text-xs text-parchment-dim/60">
            Free. No sign-up. The cards speak only to you.
          </p>
        </section>
      )}

      {stage !== "ask" && (
        <section className="w-full max-w-4xl fade-up">
          <p className="text-center font-mystic italic text-parchment-dim mb-8 px-4">
            &ldquo;{question}&rdquo;
          </p>

          <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-3xl mx-auto">
            {cards.map((c, i) => (
              <div key={i} className="flex flex-col items-center">
                <p className="font-mystic text-gold-soft text-sm sm:text-base mb-2 uppercase tracking-widest">
                  {c.position}
                </p>
                <div className="flip-container w-full aspect-[2/3] max-w-[200px]">
                  <div
                    className={`flip-inner relative w-full h-full ${flipped[i] ? "flipped" : ""}`}
                  >
                    <div className="flip-face card-back absolute inset-0 rounded-xl flex items-center justify-center">
                      <span className="text-gold-soft text-4xl sm:text-5xl opacity-80">✶</span>
                    </div>
                    <div
                      className={`flip-face flip-back card-face absolute inset-0 rounded-xl p-3 sm:p-4 flex flex-col items-center justify-between ${c.reversed ? "rotate-180" : ""}`}
                    >
                      <div className="text-gold-soft text-2xl sm:text-3xl">{c.card.symbol}</div>
                      <div className="text-center px-1">
                        <div className="font-mystic text-base sm:text-lg gold-text leading-tight">
                          {c.card.name}
                        </div>
                        {c.reversed && (
                          <div className="text-[10px] sm:text-xs text-parchment-dim/70 italic mt-1">
                            reversed
                          </div>
                        )}
                      </div>
                      <div className="text-gold-soft text-2xl sm:text-3xl rotate-180">
                        {c.card.symbol}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 max-w-2xl mx-auto">
            {loadingReading && (
              <div className="text-center">
                <div className="inline-block text-3xl pulse-glow">✦</div>
                <p className="font-mystic italic text-parchment-dim mt-3">
                  The cards are speaking...
                </p>
              </div>
            )}

            {error && stage === "revealed" && (
              <p className="text-center text-rose-300 italic">{error}</p>
            )}

            {reading && (
              <article className="fade-up bg-night-2/40 border border-gold/20 rounded-2xl p-6 sm:p-8 backdrop-blur-sm">
                <div className="text-center text-gold-soft text-2xl mb-4">✦ ✦ ✦</div>
                <div className="font-mystic text-lg sm:text-xl leading-relaxed text-parchment whitespace-pre-line">
                  {reading}
                </div>
              </article>
            )}

            {(reading || error) && (
              <div className="mt-8 text-center">
                <button
                  onClick={reset}
                  className="font-mystic text-lg text-gold hover:text-gold-soft border border-gold/40 hover:border-gold rounded-full px-6 py-2 transition"
                >
                  Draw again ✦
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      <footer className="mt-16 text-center text-xs text-parchment-dim/50 max-w-md px-4">
        <p>
          For entertainment and reflection. The cards are a mirror — your
          choices are your own.
        </p>
        <p className="mt-2">© Velvet Tarot · whispers from the cards</p>
      </footer>
    </main>
  );
}
