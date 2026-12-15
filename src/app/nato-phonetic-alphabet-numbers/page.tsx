import Link from 'next/link';
import NatoSectionNav from '@/components/NatoSectionNav';
import { NatoDigitsTable } from '@/components/NatoTables';
import { buildMetadata } from '@/lib/metadata';
import { NATO_EXTRAS } from '@/lib/nato';

export const metadata = buildMetadata({
  path: '/nato-phonetic-alphabet-numbers',
  title: 'NATO Phonetic Alphabet Numbers - Radio Pronunciation 0-9',
  description:
    'How digits 0-9 are pronounced on the radio: Wun, Too, Tree, Fower, Fife, Niner. Full table with pronunciation, Morse code, audio, and hundred, thousand and decimal words.',
  keywords:
    'phonetic alphabet numbers, nato phonetic alphabet numbers, radio numbers, niner, wun too tree, nato numbers pronunciation, phonetic numbers chart, icao numbers',
});

const FAQS: { q: string; a: string }[] = [
  {
    q: 'How do you say numbers in the NATO phonetic alphabet?',
    a: 'Digits do not have code words like letters do; instead each digit is given a distinct pronunciation. Zero is ZE-RO, one is WUN, two is TOO, three is TREE, four is FOW-er, five is FIFE, six is SIX, seven is SEV-en, eight is AIT and nine is NIN-er. Each digit is spoken separately rather than as a round number.',
  },
  {
    q: 'Why is 3 pronounced TREE and 9 NINER?',
    a: 'The altered forms are chosen to survive a noisy radio link. TREE avoids the "th" sound, which is difficult for many non-native speakers and can be lost in static. NINER ends in an r so it cannot be confused with the German word nein. FIFE replaces five to avoid confusion with "fire", and AIT replaces eight.',
  },
  {
    q: 'How do you read a decimal number on the radio?',
    a: 'Speak each digit separately and say DECIMAL (DAY-SEE-MAL) at the decimal point. For example 120.3 is "Wun Too Zero Decimal Tree". Do not say "one hundred and twenty point three".',
  },
  {
    q: 'When do you say HUNDRED and THOUSAND?',
    a: 'For whole hundreds and whole thousands, such as altitudes and cloud heights: 800 feet is "Ait Hundred feet" and 3,400 feet is "Tree Thousand Fower Hundred feet". For most other numbers, including headings, frequencies and squawk codes, each digit is read on its own.',
  },
  {
    q: 'How do you say a number like 04 or 007?',
    a: 'Keep the leading zeros and read them as digits. 04 is "Zero Fower" and 007 is "Zero Zero Seven". Dropping a leading zero changes the value of the string and is never done in radio procedure.',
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

const EXAMPLES: Array<[string, string, string]> = [
  ['39', 'Tree Niner', 'Each digit on its own; 9 always Niner'],
  ['04', 'Zero Fower', 'Keep leading zeros'],
  ['AB39', 'Alfa Bravo Tree Niner', 'Letters then digits'],
  ['800 ft', 'Ait Hundred feet', 'Whole hundreds use HUNDRED'],
  ['3,400 ft', 'Tree Thousand Fower Hundred feet', 'Thousands then hundreds'],
  ['120.3', 'Wun Too Zero Decimal Tree', 'Decimal point is spoken as DECIMAL'],
];

export default function NatoNumbersPage() {
  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="text-4xl font-bold text-white text-center mb-4">
        NATO Phonetic Alphabet Numbers
      </h1>
      <p className="text-gray-400 text-center max-w-2xl mx-auto mb-8">
        Digits 0–9 as they are spoken on the radio: Wun, Too, Tree, Fower, Fife, Niner. Each digit is
        said separately, with its own pronunciation designed to survive a noisy channel.
      </p>

      <NatoSectionNav current="/nato-phonetic-alphabet-numbers" />

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-2">Digits 0–9: Pronunciation and Morse</h2>
        <p className="text-gray-400 mb-5">
          The fourth column shows the form spoken on the radio. Morse patterns link to the matching{' '}
          <Link href="/numbers" className="text-blue-400 hover:text-blue-300 underline">
            Morse numbers page
          </Link>
          .
        </p>
        <NatoDigitsTable />
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">Why TREE, FIFE and NINER?</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Ordinary English number names get misheard over a bad radio line, especially between
          speakers of different languages. Radio procedure replaces the risky ones:
        </p>
        <ul className="space-y-3 text-gray-300">
          <li>
            <strong className="text-white">3 → TREE</strong> avoids the &quot;th&quot; sound, which
            does not exist in many languages and blurs in static.
          </li>
          <li>
            <strong className="text-white">5 → FIFE</strong> cannot be confused with &quot;fire&quot;
            on a scratchy channel.
          </li>
          <li>
            <strong className="text-white">9 → NINER</strong> ends in an &quot;r&quot; so it stays
            separate from the German word nein.
          </li>
          <li>
            <strong className="text-white">4 → FOWER</strong> and <strong className="text-white">8 →
            AIT</strong> follow the same idea — spelling the spoken sound rather than the English
            word.
          </li>
          <li>
            <strong className="text-white">0 → ZE-RO</strong> rather than &quot;oh&quot;, which
            would be indistinguishable from the letter O.
          </li>
        </ul>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">Extra Radio Words</h2>
        <p className="text-gray-400 mb-5">
          Figures and punctuation that come up with numbers in air traffic and radio procedure:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-800 rounded-lg overflow-hidden">
            <thead className="bg-gray-800 text-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">Symbol</th>
                <th className="px-4 py-3 text-left">Word</th>
                <th className="px-4 py-3 text-left">Pronunciation</th>
                <th className="px-4 py-3 text-left">Use</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              {NATO_EXTRAS.map((entry) => (
                <tr key={`${entry.symbol}-${entry.word}`} className="border-t border-gray-800">
                  <td className="px-4 py-2 font-mono text-white whitespace-nowrap">{entry.symbol}</td>
                  <td className="px-4 py-2 font-medium text-white">{entry.word}</td>
                  <td className="px-4 py-2 font-mono text-xs">{entry.pronunciation}</td>
                  <td className="px-4 py-2 text-gray-400 text-xs">{entry.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">Worked Examples</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-800 rounded-lg overflow-hidden">
            <thead className="bg-gray-800 text-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">Written</th>
                <th className="px-4 py-3 text-left">Spoken</th>
                <th className="px-4 py-3 text-left">Note</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              {EXAMPLES.map(([written, spoken, note]) => (
                <tr key={written} className="border-t border-gray-800">
                  <td className="px-4 py-2 font-mono text-white whitespace-nowrap">{written}</td>
                  <td className="px-4 py-2 text-green-400 font-mono text-xs">{spoken}</td>
                  <td className="px-4 py-2 text-gray-400 text-xs">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-400 text-sm mt-4">
          To convert letters and digits into code words automatically, use the{' '}
          <Link href="/nato-phonetic-alphabet-translator" className="text-blue-400 hover:text-blue-300 underline">
            NATO phonetic alphabet translator
          </Link>
          .
        </p>
      </section>

      <section className="mb-14">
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

      <section className="border-t border-gray-800 pt-8">
        <h2 className="text-lg font-bold text-white mb-4">Related Pages</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            ['/nato-phonetic-alphabet', 'NATO Phonetic Alphabet', 'Full overview, chart and translator'],
            ['/nato-phonetic-alphabet-chart', 'Printable Chart', 'Letters, digits and Morse on one sheet'],
            ['/nato-phonetic-alphabet-translator', 'Translator', 'Text to code words with radio digits'],
            ['/nato-phonetic-alphabet-quiz', 'Quiz', 'Practise the digit pronunciations'],
            ['/military-alphabet', 'Military Alphabet', 'The 26 code words in military use'],
            ['/aviation-alphabet', 'Aviation Alphabet', 'How pilots read numbers and callsigns'],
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
