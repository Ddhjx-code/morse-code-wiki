import Link from 'next/link';
import NatoSectionNav from '@/components/NatoSectionNav';
import NatoTranslator from '@/components/NatoTranslator';
import { NatoAlphabetTable } from '@/components/NatoTables';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata({
  path: '/military-alphabet',
  title: 'Military Alphabet - NATO Phonetic Alphabet Chart, Words & Translator',
  description:
    'The military alphabet is the 26-word NATO phonetic alphabet: Alfa to Zulu with pronunciations, Morse code, a live translator, and how it differs from the WWII Able Baker alphabet.',
  keywords:
    'military alphabet, military alphabet words, military alphabet chart, military alphabet translator, military phonetic alphabet, army alphabet, military alphabet code, able baker alphabet',
});

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is the military alphabet?',
    a: 'The military alphabet is the set of 26 code words from Alfa to Zulu used to spell letters clearly over radio and telephone lines. It is the same list as the NATO phonetic alphabet and the ICAO radiotelephony spelling alphabet, adopted by NATO and civil aviation in 1956 and unchanged since.',
  },
  {
    q: 'What are the 26 military alphabet words?',
    a: 'Alfa, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu. Note the official spellings: Alfa with an f, Juliett with a double t, and X-ray with a hyphen.',
  },
  {
    q: 'Why is it called the Able Baker alphabet?',
    a: 'From 1941 the US Army and Navy used a joint spelling alphabet whose first two words were Able and Baker, so it became known as the Able Baker alphabet. The Royal Air Force adopted it in 1943. It was replaced in 1956 by the current NATO/ICAO list, which changed most of the words — for example Able became Alfa, Baker became Bravo, Dog became Delta and Zebra became Zulu.',
  },
  {
    q: 'Is the military alphabet different from the NATO phonetic alphabet?',
    a: 'No. In ordinary usage the two names mean the same 26 code words. NATO forces use the ICAO list, which is why the alphabet is widely called the NATO phonetic alphabet. Only the older WWII-era Able Baker list is genuinely different.',
  },
  {
    q: 'How do soldiers read numbers over the radio?',
    a: 'Digits are spoken one at a time with special pronunciations: 0 ZE-RO, 1 WUN, 2 TOO, 3 TREE, 4 FOW-er, 5 FIFE, 6 SIX, 7 SEV-en, 8 AIT, 9 NIN-er. So the reference B39 is said "Bravo Tree Niner".',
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

const ABLE_BAKER: Array<[string, string, string]> = [
  ['A', 'Able', 'Alfa'],
  ['B', 'Baker', 'Bravo'],
  ['C', 'Charlie', 'Charlie'],
  ['D', 'Dog', 'Delta'],
  ['E', 'Easy', 'Echo'],
  ['F', 'Fox', 'Foxtrot'],
  ['G', 'George', 'Golf'],
  ['H', 'How', 'Hotel'],
  ['I', 'Item', 'India'],
  ['J', 'Jig', 'Juliett'],
  ['K', 'King', 'Kilo'],
  ['L', 'Love', 'Lima'],
  ['M', 'Mike', 'Mike'],
  ['N', 'Nan', 'November'],
  ['O', 'Oboe', 'Oscar'],
  ['P', 'Peter', 'Papa'],
  ['Q', 'Queen', 'Quebec'],
  ['R', 'Roger', 'Romeo'],
  ['S', 'Sugar', 'Sierra'],
  ['T', 'Tare', 'Tango'],
  ['U', 'Uncle', 'Uniform'],
  ['V', 'Victor', 'Victor'],
  ['W', 'William', 'Whiskey'],
  ['X', 'X-ray', 'X-ray'],
  ['Y', 'Yoke', 'Yankee'],
  ['Z', 'Zebra', 'Zulu'],
];

export default function MilitaryAlphabetPage() {
  return (
    <div className="py-12 px-4 max-w-5xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="text-4xl font-bold text-white text-center mb-4">Military Alphabet</h1>
      <p className="text-gray-400 text-center max-w-3xl mx-auto mb-8">
        The 26 code words used by NATO and allied armed forces to spell letters without being
        misheard: Alfa, Bravo, Charlie… through Zulu. It is the same list as the{' '}
        <Link href="/nato-phonetic-alphabet" className="text-blue-400 hover:text-blue-300 underline">
          NATO phonetic alphabet
        </Link>
        . Below you get the full chart, a live translator, and how it differs from the WWII-era
        Able Baker alphabet.
      </p>

      <NatoSectionNav current="/military-alphabet" />

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">Military Alphabet Translator</h2>
        <NatoTranslator initialDirection="encode" />
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-2">Military Alphabet Chart (Words &amp; Pronunciation)</h2>
        <p className="text-gray-400 mb-5">
          The current NATO/ICAO list, adopted in 1956 — 26 code words with pronunciation, stress and
          Morse code.
        </p>
        <NatoAlphabetTable />
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">What Changed: Able Baker (1941) vs NATO (1956)</h2>
        <p className="text-gray-300 leading-relaxed mb-5">
          The US Army and Navy adopted a joint spelling alphabet in 1941; its first two words were
          Able and Baker, and the name stuck. The Royal Air Force adopted it in 1943. When NATO and
          ICAO agreed a single international list in 1956, most of the words changed to work across
          English, French and Spanish: Able became Alfa, Baker became Bravo, Dog became Delta and
          Zebra became Zulu, to give four examples.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-800 rounded-lg overflow-hidden">
            <thead className="bg-gray-800 text-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">Letter</th>
                <th className="px-4 py-3 text-left">Able Baker (1941)</th>
                <th className="px-4 py-3 text-left">NATO (1956)</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              {ABLE_BAKER.map(([letter, oldWord, newWord]) => (
                <tr key={letter} className="border-t border-gray-800">
                  <td className="px-4 py-2 font-bold text-white">{letter}</td>
                  <td className="px-4 py-2 text-gray-400">{oldWord}</td>
                  <td
                    className={`px-4 py-2 ${
                      oldWord === newWord ? 'text-gray-400' : 'text-white font-medium'
                    }`}
                  >
                    {newWord}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          Source: NATO, &quot;The NATO phonetic alphabet&quot; (nato.int). Words shown in white
          changed between the two lists.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">How the Military Alphabet Is Read</h2>
        <ol className="text-gray-300 space-y-3 list-decimal list-inside leading-relaxed">
          <li>
            <strong className="text-white">One word per letter.</strong> B is always Bravo, S is
            always Sierra. Never invent a word locally — &quot;B as in boy&quot; makes the listener
            guess which letter you meant.
          </li>
          <li>
            <strong className="text-white">Stress the capitalised syllable.</strong> The chart above
            marks the stressed syllable in capitals, for example BRAH-voh and see-AIR-rah.
          </li>
          <li>
            <strong className="text-white">Read digits separately.</strong> 39 is &quot;Tree
            Niner&quot;. The radio forms are listed on the{' '}
            <Link href="/nato-phonetic-alphabet-numbers" className="text-blue-400 hover:text-blue-300 underline">
              numbers page
            </Link>
            .
          </li>
        </ol>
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
            ['/nato-phonetic-alphabet', 'NATO Phonetic Alphabet', 'Full overview and history'],
            ['/nato-phonetic-alphabet-chart', 'Printable Chart', 'One-page reference with Morse'],
            ['/nato-phonetic-alphabet-translator', 'Translator', 'Text to code words and back'],
            ['/nato-phonetic-alphabet-quiz', 'Quiz', 'Practise the code words'],
            ['/nato-phonetic-alphabet-numbers', 'Numbers', 'Radio digits 0-9'],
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
