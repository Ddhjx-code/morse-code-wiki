import Link from 'next/link';
import NatoSectionNav from '@/components/NatoSectionNav';
import NatoPrintButton from '@/components/NatoPrintButton';
import { buildMetadata } from '@/lib/metadata';
import { NATO_DIGITS, NATO_EXTRAS, NATO_LETTERS, natoMorse } from '@/lib/nato';

export const metadata = buildMetadata({
  path: '/nato-phonetic-alphabet-chart',
  title: 'NATO Phonetic Alphabet Chart - Printable A-Z with Pronunciation',
  description:
    'Printable NATO phonetic alphabet chart: all 26 code words with ICAO pronunciation and Morse code, plus radio digits 0-9 and decimal words. Print or save as PDF in one page.',
  keywords:
    'nato phonetic alphabet chart, phonetic alphabet chart, nato alphabet chart, nato phonetic alphabet printable, phonetic alphabet chart pdf, nato phonetic alphabet pdf, military alphabet chart',
});

const FAQS: { q: string; a: string }[] = [
  {
    q: 'How do I print this NATO phonetic alphabet chart?',
    a: 'Press the Print chart button, or use your browser\'s print command (Ctrl+P on Windows, Command+P on Mac). Choose portrait orientation, default or narrow margins and "Save as PDF" as the destination if you want a file instead of paper. The chart is black on white so it stays legible with background graphics turned off.',
  },
  {
    q: 'Does the chart fit on one page?',
    a: 'Yes. The 26 letters, the ten digits and the extra number words are laid out as compact tables so they fit on a single A4 or US Letter page at normal scale. Set scaling to 100% rather than "shrink to fit" if the printer offers it.',
  },
  {
    q: 'What do the capital letters in the pronunciation column mean?',
    a: 'The capital syllable is the one that carries the stress. For example, in "AL-fah" the first syllable is stressed, while in "hoh-TELL" the second is. Every letter word has one stressed syllable, which is what makes the words easy to recognise over a noisy radio channel.',
  },
  {
    q: 'Why does the chart include Morse code?',
    a: 'Morse code is the other way letters are transmitted one at a time, and the two systems are often learned together. Showing both lets you compare them at a glance, for example Bravo is -... in Morse and the voice code word Bravo. Click any Morse pattern in the interactive chart on the overview page to open that letter in full.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function NatoChartPage() {
  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="text-4xl font-bold text-white text-center mb-4">
        NATO Phonetic Alphabet Chart
      </h1>
      <p className="text-gray-400 text-center max-w-2xl mx-auto mb-8">
        A one-page printable reference of the 26 NATO code words with ICAO pronunciations, radio
        digit pronunciations and Morse code. Print it, save it as PDF, or keep it open on a second
        screen.
      </p>

      <NatoSectionNav current="/nato-phonetic-alphabet-chart" />

      <div className="flex flex-wrap items-center justify-center gap-4 mb-8 print:hidden">
        <NatoPrintButton />
        <span className="text-sm text-gray-500">
          Or press <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-xs">Ctrl+P</kbd> /{' '}
          <kbd className="px-1.5 py-0.5 bg-gray-800 rounded text-xs">⌘+P</kbd> and choose
          &quot;Save as PDF&quot;.
        </span>
      </div>

      {/* Printable chart */}
      <div className="bg-white text-black rounded-lg p-6 sm:p-8 print:p-0 print:rounded-none print:shadow-none">
        <div className="text-center mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold">NATO Phonetic Alphabet</h2>
          <p className="text-gray-600 mt-1 text-sm">
            ICAO radiotelephony spelling alphabet (1956) — printable chart from morsecodenow.com
          </p>
        </div>

        <table className="w-full border-collapse text-sm sm:text-base">
          <thead>
            <tr className="border-b-2 border-black text-left">
              <th className="py-2 pr-2 w-12">Letter</th>
              <th className="py-2 pr-2">Code word</th>
              <th className="py-2 pr-2">Pronunciation</th>
              <th className="py-2 pr-4 text-right whitespace-nowrap">Morse</th>
            </tr>
          </thead>
          <tbody>
            {NATO_LETTERS.map((entry) => (
              <tr key={entry.letter} className="border-b border-gray-200">
                <td className="py-1.5 pr-2 font-bold">{entry.letter}</td>
                <td className="py-1.5 pr-2">
                  {entry.word}
                  {entry.note && (
                    <span className="text-gray-500 text-xs"> ({entry.note})</span>
                  )}
                </td>
                <td className="py-1.5 pr-2 font-mono text-xs sm:text-sm">{entry.pronunciation}</td>
                <td className="py-1.5 pr-4 text-right font-mono whitespace-nowrap">
                  {natoMorse(entry.letter)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="grid sm:grid-cols-2 gap-6 mt-6">
          <div>
            <h3 className="text-lg font-bold mb-2 border-b-2 border-black pb-1">Digits 0–9</h3>
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-gray-300 text-left">
                  <th className="py-1.5 pr-2 w-10">Digit</th>
                  <th className="py-1.5 pr-2">Spoken</th>
                  <th className="py-1.5 pr-2">Pronunciation</th>
                  <th className="py-1.5 text-right">Morse</th>
                </tr>
              </thead>
              <tbody>
                {NATO_DIGITS.map((entry) => (
                  <tr key={entry.digit} className="border-b border-gray-200">
                    <td className="py-1.5 pr-2 font-bold">{entry.digit}</td>
                    <td className="py-1.5 pr-2">{entry.word}</td>
                    <td className="py-1.5 pr-2 font-mono text-xs">{entry.pronunciation}</td>
                    <td className="py-1.5 text-right font-mono whitespace-nowrap">
                      {natoMorse(entry.digit)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-2 border-b-2 border-black pb-1">
              Extra Radio Words
            </h3>
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-gray-300 text-left">
                  <th className="py-1.5 pr-2">Symbol</th>
                  <th className="py-1.5 pr-2">Word</th>
                  <th className="py-1.5">Pronunciation</th>
                </tr>
              </thead>
              <tbody>
                {NATO_EXTRAS.map((entry) => (
                  <tr key={`${entry.symbol}-${entry.word}`} className="border-b border-gray-200">
                    <td className="py-1.5 pr-2 font-mono">{entry.symbol}</td>
                    <td className="py-1.5 pr-2">{entry.word}</td>
                    <td className="py-1.5 font-mono text-xs">{entry.pronunciation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs text-gray-500 mt-3">
              Stress: the syllable in capitals is the stressed one. Alfa, Juliett and X-ray keep
              their official spellings.
            </p>
          </div>
        </div>
      </div>

      {/* Explanatory content */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold text-white mb-3">How to Read This Chart</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Each row answers one question: instead of the letter, which word do I say? For B you say
          &quot;Bravo&quot;, for S &quot;Sierra&quot;, and for Z &quot;Zulu&quot;. The pronunciation
          column shows where the stress falls — capitals mark the stressed syllable — and the Morse
          column gives the dot-dash pattern for the same letter.
        </p>
        <p className="text-gray-300 leading-relaxed">
          The digits table works the same way, except the spoken words are altered to survive radio
          static: 3 is TREE, 5 is FIFE and 9 is NINER. Say the digits one at a time rather than as
          a round number, so 42 is &quot;Fower Too&quot;, not &quot;forty-two&quot;.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-white mb-4">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {FAQS.map((faq) => (
            <div key={faq.q} className="bg-gray-900 border border-gray-800 rounded-lg p-4">
              <h3 className="text-white font-semibold mb-1.5">{faq.q}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 border-t border-gray-800 pt-8">
        <h2 className="text-lg font-bold text-white mb-4">Related Pages</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            ['/nato-phonetic-alphabet', 'NATO Phonetic Alphabet', 'Full overview with live translator'],
            ['/nato-phonetic-alphabet-translator', 'Translator', 'Convert text to code words and back'],
            ['/nato-phonetic-alphabet-quiz', 'Quiz', 'Practice the letters and digits'],
            ['/nato-phonetic-alphabet-numbers', 'Numbers', 'How digits are said on the radio'],
            ['/military-alphabet', 'Military Alphabet', 'History and the old Able Baker list'],
            ['/aviation-alphabet', 'Aviation Alphabet', 'ICAO alphabet in the cockpit'],
          ].map(([href, title, desc]) => (
            <Link
              key={href}
              href={href}
              className="p-3 bg-gray-900 border border-gray-800 rounded-lg hover:border-gray-600 transition-colors"
            >
              <span className="text-sm font-medium text-white">{title}</span>
              <span className="block text-xs text-gray-500 mt-0.5">{desc}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
