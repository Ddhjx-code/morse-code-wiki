import Link from 'next/link';
import NatoSpeechButton from '@/components/NatoSpeechButton';
import { NATO_DIGITS, NATO_LETTERS, natoMorse } from '@/lib/nato';

interface TableProps {
  showMorse?: boolean;
  showAudio?: boolean;
}

export function NatoAlphabetTable({ showMorse = true, showAudio = true }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border border-gray-800 rounded-lg overflow-hidden">
        <thead className="bg-gray-800 text-gray-200">
          <tr>
            <th className="px-4 py-3 text-left">Letter</th>
            <th className="px-4 py-3 text-left">Code word</th>
            <th className="px-4 py-3 text-left">Pronunciation</th>
            {showMorse && <th className="px-4 py-3 text-left">Morse</th>}
            {showAudio && <th className="px-4 py-3 text-left">Audio</th>}
          </tr>
        </thead>
        <tbody className="text-gray-300">
          {NATO_LETTERS.map((entry) => (
            <tr key={entry.letter} className="border-t border-gray-800">
              <td className="px-4 py-2.5 font-bold text-white text-lg">{entry.letter}</td>
              <td className="px-4 py-2.5">
                <span className="font-medium text-white">{entry.word}</span>
                {entry.note && (
                  <span className="block text-xs text-gray-500 mt-0.5">{entry.note}</span>
                )}
              </td>
              <td className="px-4 py-2.5 font-mono text-xs text-gray-300">{entry.pronunciation}</td>
              {showMorse && (
                <td className="px-4 py-2.5">
                  <Link
                    href={`/${entry.letter.toLowerCase()}-in-morse-code`}
                    className="font-mono text-green-400 hover:text-green-300"
                    title={`${entry.letter} in Morse code`}
                  >
                    {natoMorse(entry.letter)}
                  </Link>
                </td>
              )}
              {showAudio && (
                <td className="px-4 py-2.5">
                  <NatoSpeechButton text={entry.word} label="Play code word" />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function NatoDigitsTable({ showMorse = true, showAudio = true }: TableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border border-gray-800 rounded-lg overflow-hidden">
        <thead className="bg-gray-800 text-gray-200">
          <tr>
            <th className="px-4 py-3 text-left">Digit</th>
            <th className="px-4 py-3 text-left">Digit word</th>
            <th className="px-4 py-3 text-left">Radio pronunciation</th>
            {showMorse && <th className="px-4 py-3 text-left">Morse</th>}
            {showAudio && <th className="px-4 py-3 text-left">Audio</th>}
          </tr>
        </thead>
        <tbody className="text-gray-300">
          {NATO_DIGITS.map((entry) => (
            <tr key={entry.digit} className="border-t border-gray-800">
              <td className="px-4 py-2.5 font-bold text-white text-lg">{entry.digit}</td>
              <td className="px-4 py-2.5">
                <span className="font-medium text-white">{entry.word}</span>
                {entry.note && (
                  <span className="block text-xs text-gray-500 mt-0.5">{entry.note}</span>
                )}
              </td>
              <td className="px-4 py-2.5">
                <span className="font-mono text-xs text-gray-300">{entry.pronunciation}</span>
                <span className="text-xs text-gray-500"> · spoken &quot;{entry.radio}&quot;</span>
              </td>
              {showMorse && (
                <td className="px-4 py-2.5">
                  <Link
                    href={`/${entry.digit}-in-morse-code`}
                    className="font-mono text-green-400 hover:text-green-300"
                    title={`${entry.digit} in Morse code`}
                  >
                    {natoMorse(entry.digit)}
                  </Link>
                </td>
              )}
              {showAudio && (
                <td className="px-4 py-2.5">
                  <NatoSpeechButton text={entry.radio} label="Play digit" />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
