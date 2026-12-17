import { CHAR_TO_MORSE } from '@/lib/morse';
import CopyButton from './CopyButton';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

// One compact, complete A-Z table plus a copy button, so the first screen
// answers "what is X in Morse code" without scrolling through 26 cards.
export default function AlphabetQuickReference() {
  const plain = LETTERS.map(letter => `${letter} ${CHAR_TO_MORSE[letter]}`).join('\n');

  return (
    <section className="mb-10" aria-label="Complete Morse code alphabet chart">
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <p className="text-sm text-gray-400">
            International Morse code — all 26 letters, A to Z
          </p>
          <CopyButton text={plain} label="Copy A–Z list" />
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-2">
          {LETTERS.map(letter => (
            <div
              key={letter}
              className="flex items-baseline justify-between gap-2 rounded-md bg-gray-950/60 border border-gray-800 px-3 py-2"
            >
              <span className="font-bold text-white">{letter}</span>
              <span className="font-mono text-green-400 tracking-wider text-sm">
                {CHAR_TO_MORSE[letter]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
