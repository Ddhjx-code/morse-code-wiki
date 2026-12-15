import Link from 'next/link';
import NatoTranslator from '@/components/NatoTranslator';
import NatoSectionNav from '@/components/NatoSectionNav';
import { NatoAlphabetTable, NatoDigitsTable } from '@/components/NatoTables';
import { buildMetadata } from '@/lib/metadata';
import { NATO_LETTERS } from '@/lib/nato';

export const metadata = buildMetadata({
  path: '/nato-phonetic-alphabet',
  title: 'NATO Phonetic Alphabet - Complete A-Z Chart, Pronunciation & Translator',
  description:
    'The full NATO phonetic alphabet: 26 code words from Alfa to Zulu with ICAO pronunciations, radio digits 0-9, a live translator and audio. Free, no signup.',
  keywords:
    'nato phonetic alphabet, phonetic alphabet, nato alphabet, nato phonetic alphabet code, nato phonetic alphabet words, nato phonetic alphabet chart, nato phonetic alphabet translator, military alphabet, icao phonetic alphabet',
});

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is the NATO phonetic alphabet?',
    a: 'The NATO phonetic alphabet is a spelling alphabet: 26 code words, one for each letter from A (Alfa) to Z (Zulu), used to say letters clearly over radio or telephone lines. Saying "Bravo" instead of "B" stops B being misheard as D, or M as N. Its formal name is the ICAO/NATO radiotelephony spelling alphabet, and the list has been the international standard since 1956.',
  },
  {
    q: 'Is the NATO phonetic alphabet the same as the military alphabet?',
    a: 'In everyday use, yes. "Military alphabet" almost always means these same 26 code words, because NATO forces and most allied militaries use them. The US military used an older set called the Able Baker alphabet from 1941 until the NATO standard replaced it in 1956, and a few units still fall back on local words such as "David" for D.',
  },
  {
    q: 'Why is Alfa spelled with an f and Juliett with two t\'s?',
    a: 'Both spellings are deliberate. Alfa is written with an f because the letters "ph" are not pronounced as an f in every language. Juliett ends in a double t so that French speakers, who would normally leave a final single t silent, pronounce it. X-ray keeps its hyphen and is the only two-part word in the list.',
  },
  {
    q: 'What are the numbers in the NATO phonetic alphabet?',
    a: 'Digits have their own radio pronunciations: 0 is ZE-RO, 1 WUN, 2 TOO, 3 TREE, 4 FOW-er, 5 FIFE, 6 SIX, 7 SEV-en, 8 AIT and 9 NIN-er. Three, five and nine are altered on purpose: TREE avoids the "th" sound, FIFE cannot be confused with "fire", and NINER avoids confusion with the German word "nein".',
  },
  {
    q: 'Is the NATO phonetic alphabet the same as the International Phonetic Alphabet (IPA)?',
    a: 'No. The International Phonetic Alphabet is a system of symbols that records how speech sounds are pronounced, used by linguists and dictionaries. The NATO phonetic alphabet is a spelling alphabet of 26 whole words, used to pass letters across a noisy channel. Both are often shortened to "phonetic alphabet", which is why the two get mixed up.',
  },
  {
    q: 'How do you spell a word using the NATO phonetic alphabet?',
    a: 'Say the word first so the listener knows what is coming, then give one code word per letter. For example, to pass the reference "B39": "Bravo, Tree, Niner" — Bravo for B, followed by the radio pronunciations of 3 and 9. For a word such as SOS you would say "Sierra Oscar Sierra".',
  },
  {
    q: 'Who uses the NATO phonetic alphabet?',
    a: 'Pilots and air traffic controllers, military forces, maritime and emergency services, amateur radio operators, and call centres or banks confirming booking references and account details. It is used anywhere a single misheard letter would change the meaning of the message.',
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

const TIMELINE: { year: string; event: string }[] = [
  {
    year: '1927',
    event:
      'The International Telecommunication Union (ITU) publishes the first internationally recognised spelling alphabet, built mostly from city and country names such as Amsterdam and Baltimore.',
  },
  {
    year: '1932',
    event: 'The ITU revises its list; many of the words still change from one edition to the next.',
  },
  {
    year: '1941',
    event:
      'The US Army and Navy adopt a joint spelling alphabet known as the Able Baker alphabet, after its first two words: Able, Baker, Charlie, Dog, Easy…',
  },
  {
    year: '1943',
    event: 'The Royal Air Force adopts the Able Baker alphabet as well.',
  },
  {
    year: '1951',
    event:
      'IATA introduces a new alphabet for civil aviation (effective 1 November 1951) with words chosen to work across English, French and Spanish.',
  },
  {
    year: '1956',
    event:
      'After a review led by the UK and the US, NATO and ICAO agree on a single list. NATO allies are advised on 21 February 1956 that the new phonetic alphabet takes effect on 1 March 1956. The ITU adopts it a few years later.',
  },
];

export default function NatoPhoneticAlphabetPage() {
  return (
    <div className="py-12 px-4 max-w-5xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="text-4xl font-bold text-white text-center mb-4">NATO Phonetic Alphabet</h1>
      <p className="text-gray-400 text-center max-w-3xl mx-auto mb-8">
        The 26-word spelling alphabet used on radio and phone lines to say letters without
        ambiguity: A is Alfa, B is Bravo, and so on through to Z for Zulu. Use the translator
        below, or scroll to the full chart with ICAO pronunciations, radio digits and audio.
      </p>

      <NatoSectionNav current="/nato-phonetic-alphabet" />

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">NATO Phonetic Alphabet Translator</h2>
        <NatoTranslator initialDirection="encode" />
      </section>

      <section id="chart" className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-2">NATO Phonetic Alphabet Chart (A–Z)</h2>
        <p className="text-gray-400 mb-5">
          All 26 code words with the ICAO pronunciation. The capital syllable is the stressed one.
          Click a Morse pattern to open that letter on the{' '}
          <Link href="/alphabet" className="text-blue-400 hover:text-blue-300 underline">
            Morse code alphabet
          </Link>
          .
        </p>
        <NatoAlphabetTable />
        <p className="text-xs text-gray-500 mt-3">
          {NATO_LETTERS.length} letters, from Alfa to Zulu. Audio uses your browser&apos;s speech
          synthesis; the written pronunciation next to each word is the reliable reference.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-2">Numbers 0–9</h2>
        <p className="text-gray-400 mb-5">
          Digits are read one at a time with their own pronunciations, so 39 is{' '}
          <span className="font-mono text-gray-300">Tree Niner</span>, not &quot;thirty-nine&quot;.
          See the{' '}
          <Link href="/nato-phonetic-alphabet-numbers" className="text-blue-400 hover:text-blue-300 underline">
            numbers guide
          </Link>{' '}
          for hundred, thousand, decimal and full stop.
        </p>
        <NatoDigitsTable />
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-2">
          Why Alfa, Juliett and X-ray Look &quot;Wrong&quot;
        </h2>
        <p className="text-gray-400 mb-4">
          Three words in the list are not spelled the way you would normally write them, and all
          three are deliberate:
        </p>
        <ul className="space-y-3 text-gray-300">
          <li>
            <strong className="text-white">Alfa</strong> uses an f rather than ph because the letters
            &quot;ph&quot; are not pronounced as an f in every language. Writing the sound plainly
            keeps the word recognisable to speakers of French, Spanish and others.
          </li>
          <li>
            <strong className="text-white">Juliett</strong> ends in a double t so that French
            speakers, who would normally treat a final single t as silent, still pronounce it.
          </li>
          <li>
            <strong className="text-white">X-ray</strong> is hyphenated and is the only two-part
            word in the alphabet. It is still spoken as a single unit.
          </li>
        </ul>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">A Short History</h2>
        <div className="space-y-3">
          {TIMELINE.map((item) => (
            <div
              key={item.year}
              className="flex gap-4 bg-gray-900 border border-gray-800 rounded-lg p-4"
            >
              <span className="font-mono text-green-400 font-semibold w-16 shrink-0">
                {item.year}
              </span>
              <p className="text-sm text-gray-300 leading-relaxed">{item.event}</p>
            </div>
          ))}
        </div>
        <p className="text-gray-400 text-sm mt-4">
          Source: NATO, &quot;The NATO phonetic alphabet&quot; (nato.int). The 26 words have not
          changed since the 1956 agreement.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">Phonetic Alphabet vs IPA</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Both are called &quot;phonetic alphabets&quot;, but they solve different problems. The
          International Phonetic Alphabet (IPA) is a set of symbols that records speech sounds —
          the kind of notation in a dictionary pronunciation key. The NATO alphabet is a{' '}
          <em>spelling</em> alphabet: 26 ordinary words, one per letter, chosen so each sounds
          clearly different from the others on a noisy channel.
        </p>
        <p className="text-gray-300 leading-relaxed">
          In short: IPA transcribes how a word sounds; the NATO alphabet spells out which letters a
          word contains. If you are looking for pronunciation symbols, you want the IPA. If you are
          spelling a name or a reference code aloud, you want this page.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">Where It Is Used</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            [
              'Aviation',
              'Aircraft call signs, taxiways, waypoints and runway designators. A registration such as G-BXKL is read as "Golf Bravo X-ray Kilo Lima".',
            ],
            [
              'Military',
              'Call signs, grid references and unit names across NATO forces. The US used the older Able Baker alphabet until 1956.',
            ],
            [
              'Maritime and emergency services',
              'Marine VHF radio, fire, ambulance and search-and-rescue teams spelling names and locations.',
            ],
            [
              'Everyday phone calls',
              'Call centres, banks and airlines confirming booking references, account numbers and email addresses where one wrong letter is costly.',
            ],
          ].map(([title, body]) => (
            <div key={title} className="bg-gray-900 border border-gray-800 rounded-lg p-4">
              <h3 className="text-white font-semibold mb-1">{title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">How to Spell a Word with It</h2>
        <ol className="text-gray-300 space-y-3 list-decimal list-inside leading-relaxed">
          <li>
            <strong className="text-white">Say the item first.</strong> Tell the listener what is
            coming: &quot;The surname is Lee.&quot;
          </li>
          <li>
            <strong className="text-white">Give one code word per letter.</strong> &quot;I spell:
            Lima Echo Echo.&quot;
          </li>
          <li>
            <strong className="text-white">Read digits one at a time.</strong> A reference such as
            B39 is &quot;Bravo Tree Niner&quot;; keep leading zeros, so 04 is &quot;Zero Fower&quot;.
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
        <h2 className="text-lg font-bold text-white mb-4">More NATO Alphabet Tools</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            ['/nato-phonetic-alphabet-chart', 'Printable Chart', 'A–Z, digits and pronunciation on one sheet'],
            ['/nato-phonetic-alphabet-translator', 'Translator', 'Text to code words and back, with audio'],
            ['/nato-phonetic-alphabet-quiz', 'Quiz', 'Test yourself on letters, words and digits'],
            ['/nato-phonetic-alphabet-numbers', 'Numbers', 'Radio pronunciations for 0–9 and decimals'],
            ['/military-alphabet', 'Military Alphabet', 'The same 26 words in military use, past and present'],
            ['/aviation-alphabet', 'Aviation Alphabet', 'How pilots and controllers use the ICAO alphabet'],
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
