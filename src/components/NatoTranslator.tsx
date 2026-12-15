'use client';

import { useCallback, useMemo, useState } from 'react';
import { natoToText, textToNato } from '@/lib/nato';

type Direction = 'encode' | 'decode';

interface NatoTranslatorProps {
  initialDirection?: Direction;
}

const EXAMPLES = ['SOS', 'MAYDAY', 'HELLO WORLD', 'G-BXKL'];

function speakText(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text.replace(/\s*\/\s*/g, ', '));
  utterance.lang = 'en-US';
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

export default function NatoTranslator({ initialDirection = 'encode' }: NatoTranslatorProps) {
  const [direction, setDirection] = useState<Direction>(initialDirection);
  const [input, setInput] = useState('');
  const [radioDigits, setRadioDigits] = useState(true);
  const [copied, setCopied] = useState(false);

  const output = useMemo(
    () =>
      direction === 'encode'
        ? textToNato(input, { radioDigits })
        : natoToText(input),
    [direction, input, radioDigits]
  );

  const handleCopy = useCallback(async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [output]);

  const handleSwap = useCallback(() => {
    setDirection((d) => (d === 'encode' ? 'decode' : 'encode'));
    setInput(output);
  }, [output]);

  const loadExample = useCallback((example: string) => {
    setDirection('encode');
    setInput(example);
  }, []);

  const speechSource = direction === 'encode' ? output : input;

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <button
          type="button"
          onClick={() => setDirection('encode')}
          aria-pressed={direction === 'encode'}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            direction === 'encode'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          Text → NATO
        </button>
        <button
          type="button"
          onClick={() => setDirection('decode')}
          aria-pressed={direction === 'decode'}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            direction === 'decode'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
          }`}
        >
          NATO → Text
        </button>
        <button
          type="button"
          onClick={handleSwap}
          disabled={!output}
          className="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-40 transition-colors"
        >
          Swap ⇄
        </button>
        <button
          type="button"
          onClick={() => setInput('')}
          disabled={!input}
          className="px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-40 transition-colors"
        >
          Clear
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div>
          <label htmlFor="nato-input" className="block text-xs uppercase tracking-wide text-gray-500 mb-1.5">
            {direction === 'encode' ? 'Your text' : 'NATO code words'}
          </label>
          <textarea
            id="nato-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={6}
            spellCheck={false}
            placeholder={
              direction === 'encode'
                ? 'Type a name, call sign or message — e.g. MAYDAY'
                : 'Paste code words — e.g. Sierra Oscar Sierra'
            }
            className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-3 text-white font-mono text-sm leading-relaxed focus:outline-none focus:border-blue-600 resize-y"
          />
          <p className="text-xs text-gray-500 mt-1">{input.length} characters in</p>
        </div>

        <div>
          <label htmlFor="nato-output" className="block text-xs uppercase tracking-wide text-gray-500 mb-1.5">
            {direction === 'encode' ? 'NATO code words' : 'Plain text'}
          </label>
          <textarea
            id="nato-output"
            value={output}
            readOnly
            rows={6}
            className="w-full bg-gray-950 border border-gray-800 rounded-lg px-4 py-3 text-green-400 font-mono text-sm leading-relaxed resize-y"
            placeholder="Result appears here as you type"
          />
          <div className="flex items-center justify-between mt-1">
            <p className="text-xs text-gray-500">
              {output ? `${output.length} characters out` : '\u00a0'}
            </p>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!output}
              className="text-xs px-2.5 py-1 rounded bg-gray-800 text-gray-300 hover:bg-gray-700 disabled:opacity-40 transition-colors"
            >
              {copied ? 'Copied' : 'Copy result'}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 pt-5 border-t border-gray-800 flex flex-wrap items-center gap-x-6 gap-y-3">
        <label className="flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
          <input
            type="checkbox"
            checked={radioDigits}
            onChange={(e) => setRadioDigits(e.target.checked)}
            disabled={direction === 'decode'}
            className="accent-blue-600"
          />
          <span>
            Radio digit pronunciations <span className="text-gray-500">(Wun, Too, Tree…)</span>
          </span>
        </label>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-wide text-gray-500">Try</span>
          {EXAMPLES.map((example) => (
            <button
              key={example}
              type="button"
              onClick={() => loadExample(example)}
              className="text-xs px-2.5 py-1 rounded border border-gray-700 bg-gray-800 text-gray-300 hover:bg-gray-700 transition-colors"
            >
              {example}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => speakText(speechSource)}
          disabled={!speechSource}
          className="ml-auto text-xs px-2.5 py-1 rounded bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-40 transition-colors"
        >
          ▶ Play audio
        </button>
      </div>

      <p className="text-xs text-gray-500 mt-3">
        Letters become code words, digits become spoken numbers, spaces become &quot; / &quot;.
        Punctuation and characters without a code word are left out rather than guessed at.
      </p>
    </div>
  );
}
