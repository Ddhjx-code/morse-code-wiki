import Link from 'next/link';
import NatoSectionNav from '@/components/NatoSectionNav';
import { NatoAlphabetTable, NatoDigitsTable } from '@/components/NatoTables';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata({
  path: '/aviation-alphabet',
  title: 'Aviation Alphabet - ICAO Phonetic Alphabet for Pilots & ATC',
  description:
    'The aviation alphabet is the ICAO/NATO phonetic alphabet: Alfa to Zulu with pronunciation, digits and Morse code, plus worked callsign and radio examples for pilots.',
  keywords:
    'aviation alphabet, pilot alphabet, aviation phonetic alphabet, pilot alphabet chart, icao alphabet, icao phonetic alphabet, aviation alphabet chart, atc alphabet',
});

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is the aviation alphabet?',
    a: 'The aviation alphabet is the ICAO radiotelephony spelling alphabet — the same 26 code words as the NATO phonetic alphabet, from Alfa to Zulu. Pilots, air traffic controllers and ground staff use it so aircraft registrations, waypoints and taxiways cannot be misheard over the radio.',
  },
  {
    q: 'How do pilots say an aircraft registration?',
    a: 'One code word per letter, with any hyphen ignored. G-BXKL is "Golf Bravo X-ray Kilo Lima", and N123AB is "November Wun Too Tree Alfa Bravo" — the letters become code words and the digits are spoken in their radio forms.',
  },
  {
    q: 'How are runway designators and taxiways read?',
    a: 'Runway numbers are read digit by digit, so runway 27 is "runway two seven". Taxiways are identified by a letter spoken as its code word, such as "taxiway Bravo". An ATIS broadcast labelled with a letter is confirmed as "information Bravo".',
  },
  {
    q: 'Why do pilots say Tree, Fower and Niner?',
    a: 'Because ordinary number names get confused on a noisy radio channel. TREE avoids the "th" sound, FIFE cannot be heard as "fire", NINER cannot be confused with the German nein, and FOWER and AIT follow the same logic. These pronunciations are part of the ICAO standard for numbers.',
  },
  {
    q: 'How is a decimal point spoken in aviation?',
    a: 'ICAO procedure uses the word DECIMAL: the frequency 120.3 is "Wun Too Zero Decimal Tree". In US domestic procedure the word "point" is also widely used, and ICAO "decimal" is accepted there as well.',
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
  ['EGLL', 'Echo Golf Lima Lima', 'ICAO code for London Heathrow'],
  ['G-BXKL', 'Golf Bravo X-ray Kilo Lima', 'Light aircraft registration; hyphen not spoken'],
  ['N123AB', 'November Wun Too Tree Alfa Bravo', 'Registration mixing letters and digits'],
  ['Runway 27', 'Runway Two Seven', 'Runway numbers read digit by digit'],
  ['Taxiway B', 'Taxiway Bravo', 'Taxiways are named by letter'],
  ['Information B', 'Information Bravo', 'Confirms the current ATIS broadcast'],
];

export default function AviationAlphabetPage() {
  return (
    <div className="py-12 px-4 max-w-5xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="text-4xl font-bold text-white text-center mb-4">Aviation Alphabet</h1>
      <p className="text-gray-400 text-center max-w-3xl mx-auto mb-8">
        The ICAO phonetic alphabet pilots and air traffic controllers use every day — the same 26
        code words from Alfa to Zulu, plus the radio pronunciations for digits. Here is the chart,
        the number rules, and how it sounds in a real callsign.
      </p>

      <NatoSectionNav current="/aviation-alphabet" />

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-2">Aviation Alphabet Chart (A–Z)</h2>
        <p className="text-gray-400 mb-5">
          ICAO spelling alphabet with pronunciation, stress and the Morse equivalent for each
          letter.
        </p>
        <NatoAlphabetTable />
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-2">Digits in Aviation Radio</h2>
        <p className="text-gray-400 mb-5">
          Digits are read one at a time, with altered pronunciations for the ones easiest to
          mishear. Full rules and examples are on the{' '}
          <Link href="/nato-phonetic-alphabet-numbers" className="text-blue-400 hover:text-blue-300 underline">
            radio numbers page
          </Link>
          .
        </p>
        <NatoDigitsTable />
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">Worked Examples from the Cockpit</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-800 rounded-lg overflow-hidden">
            <thead className="bg-gray-800 text-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">Written</th>
                <th className="px-4 py-3 text-left">Spoken on the radio</th>
                <th className="px-4 py-3 text-left">What it is</th>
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
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">How Aviation Reads Numbers</h2>
        <ul className="space-y-3 text-gray-300 leading-relaxed">
          <li>
            <strong className="text-white">Most numbers: digit by digit.</strong> Headings,
            frequencies, squawk codes and runway numbers are read one digit at a time — runway 09
            is &quot;runway zero niner&quot;.
          </li>
          <li>
            <strong className="text-white">Whole hundreds and thousands: say the word.</strong>{' '}
            Altitudes and cloud heights that are whole hundreds or thousands use HUNDRED or
            THOUSAND: 800 feet is &quot;Ait Hundred feet&quot;, 3,400 feet is &quot;Tree Thousand
            Fower Hundred feet&quot;.
          </li>
          <li>
            <strong className="text-white">Decimals: DECIMAL.</strong> The point is spoken as the
            word, so 120.3 is &quot;Wun Too Zero Decimal Tree&quot;.
          </li>
          <li>
            <strong className="text-white">Flight levels: digit by digit.</strong> At and above the
            transition altitude, flight levels are spoken digit by digit after the words &quot;flight
            level&quot;: FL190 is &quot;flight level one niner zero&quot;.
          </li>
        </ul>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">Why It Is Called the ICAO Alphabet</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          The list was agreed in 1956 after a review led by the UK and the US. NATO adopted it on 1
          March 1956, and the International Civil Aviation Organization (ICAO) approved the same set
          for international civil aviation, which is why you see it called the ICAO phonetic
          alphabet, the NATO phonetic alphabet, or simply the aviation alphabet. The words have not
          changed since.
        </p>
        <p className="text-gray-300 leading-relaxed">
          The spelling oddities are deliberate: Alfa uses f, Juliett has a double t for French
          speakers, and X-ray keeps its hyphen. Using those official spellings is a quick way to
          tell a polished reference from a copied list.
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
            ['/nato-phonetic-alphabet', 'NATO Phonetic Alphabet', 'Full overview with translator'],
            ['/nato-phonetic-alphabet-chart', 'Printable Chart', 'One-page reference with Morse'],
            ['/nato-phonetic-alphabet-translator', 'Translator', 'Text to code words and back'],
            ['/nato-phonetic-alphabet-quiz', 'Quiz', 'Practise the 26 code words'],
            ['/nato-phonetic-alphabet-numbers', 'Numbers', 'Radio digits and decimal rules'],
            ['/military-alphabet', 'Military Alphabet', 'The same words in military use'],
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
