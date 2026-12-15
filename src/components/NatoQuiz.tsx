'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { NATO_DIGITS, NATO_LETTERS } from '@/lib/nato';

type QuizMode = 'letter-to-word' | 'word-to-letter' | 'digit-to-radio';

interface Question {
  prompt: string;
  hint: string;
  answer: string;
  options: string[];
}

const MODES: { id: QuizMode; label: string; desc: string }[] = [
  { id: 'letter-to-word', label: 'Letter → Code word', desc: 'See a letter, pick its code word' },
  { id: 'word-to-letter', label: 'Code word → Letter', desc: 'Hear a word in your head, pick the letter' },
  { id: 'digit-to-radio', label: 'Digit → Radio word', desc: 'See a digit, pick how it is said on the radio' },
];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function buildOptions(answer: string, pool: string[]): string[] {
  const distractors: string[] = [];
  const shuffledPool = shuffle(pool.filter((item) => item !== answer));
  for (const item of shuffledPool) {
    if (distractors.length >= 3) break;
    if (!distractors.includes(item)) distractors.push(item);
  }
  return shuffle([answer, ...distractors]);
}

function makeQuestion(mode: QuizMode): Question {
  if (mode === 'letter-to-word') {
    const entry = pick(NATO_LETTERS);
    return {
      prompt: entry.letter,
      hint: 'Which code word stands for this letter?',
      answer: entry.word,
      options: buildOptions(entry.word, NATO_LETTERS.map((e) => e.word)),
    };
  }
  if (mode === 'word-to-letter') {
    const entry = pick(NATO_LETTERS);
    return {
      prompt: entry.word,
      hint: 'Which letter does this code word stand for?',
      answer: entry.letter,
      options: buildOptions(entry.letter, NATO_LETTERS.map((e) => e.letter)),
    };
  }
  const entry = pick(NATO_DIGITS);
  return {
    prompt: entry.digit,
    hint: 'How is this digit said on the radio?',
    answer: entry.radio,
    options: buildOptions(entry.radio, NATO_DIGITS.map((e) => e.radio)),
  };
}

export default function NatoQuiz() {
  const [mode, setMode] = useState<QuizMode>('letter-to-word');
  const [started, setStarted] = useState(false);
  const [question, setQuestion] = useState<Question | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const start = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setStarted(true);
    setSelected(null);
    setScore({ correct: 0, total: 0 });
    setQuestion(makeQuestion(mode));
  }, [mode]);

  const switchMode = useCallback((next: QuizMode) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setMode(next);
    setStarted(false);
    setQuestion(null);
    setSelected(null);
    setScore({ correct: 0, total: 0 });
  }, []);

  const choose = useCallback(
    (option: string) => {
      if (!question || selected !== null) return;
      setSelected(option);
      const isCorrect = option === question.answer;
      setScore((prev) => ({
        correct: prev.correct + (isCorrect ? 1 : 0),
        total: prev.total + 1,
      }));
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setQuestion(makeQuestion(mode));
        setSelected(null);
      }, 1200);
    },
    [mode, question, selected]
  );

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6">
      <div className="flex flex-wrap gap-2 mb-5">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => switchMode(m.id)}
            aria-pressed={mode === m.id}
            title={m.desc}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              mode === m.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <p className="text-sm text-gray-400 mb-5">
        {MODES.find((m) => m.id === mode)?.desc}. Questions continue until you press Restart;
        reloading the page clears the score.
      </p>

      {!started && (
        <div className="text-center py-6">
          <button
            type="button"
            onClick={start}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium text-lg transition-colors"
          >
            Start quiz
          </button>
        </div>
      )}

      {started && question && (
        <div className="max-w-lg mx-auto text-center">
          <div className="flex items-center justify-between text-sm text-gray-400 mb-5">
            <span>
              Score: <span className="text-white font-semibold">{score.correct}</span> / {score.total}
            </span>
            <button
              type="button"
              onClick={start}
              className="text-xs px-2.5 py-1 rounded bg-gray-800 text-gray-300 hover:bg-gray-700 transition-colors"
            >
              Restart
            </button>
          </div>

          <p className="text-sm text-gray-400 mb-2">{question.hint}</p>
          <div className="text-5xl font-bold text-white font-mono mb-6">{question.prompt}</div>

          <div className="grid grid-cols-2 gap-3">
            {question.options.map((option) => {
              const answered = selected !== null;
              const isAnswer = option === question.answer;
              const isPicked = option === selected;
              const stateClass = !answered
                ? 'bg-gray-800 border-gray-700 text-gray-100 hover:bg-gray-700'
                : isAnswer
                  ? 'bg-green-900/50 border-green-600 text-green-200'
                  : isPicked
                    ? 'bg-red-900/50 border-red-600 text-red-200'
                    : 'bg-gray-800 border-gray-800 text-gray-500';
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => choose(option)}
                  disabled={answered}
                  className={`px-4 py-3 rounded-lg border text-sm sm:text-base font-medium transition-colors ${stateClass}`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="h-8 mt-4 text-sm">
            {selected !== null && (
              <p className={selected === question.answer ? 'text-green-400' : 'text-red-400'}>
                {selected === question.answer
                  ? 'Correct'
                  : `Not quite — the answer is ${question.answer}.`}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
