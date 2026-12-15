import Link from 'next/link';
import NatoTranslator from '@/components/NatoTranslator';
import NatoSectionNav from '@/components/NatoSectionNav';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata({
  path: '/nato-phonetic-alphabet-translator',
  title: 'NATO Phonetic Alphabet Translator - Text to Code Words & Back',
  description:
    'Convert text into NATO phonetic alphabet code words and decode code words back to letters. Handles digits, word gaps and radio pronunciations, free in your browser.',
  keywords:
    'nato phonetic alphabet translator, phonetic alphabet translator, nato alphabet translator, nato phonetic alphabet converter, phonetic alphabet converter, nato phonetic alphabet decoder, nato phonetic alphabet generator, military alphabet translator',
});

const FAQS: { q: string; a: string }[] = [
  {
    q: 'How do I use the NATO phonetic alphabet translator?',
    a: 'Type or paste your text into the left box. Each letter is replaced by its code word — A becomes Alfa, B becomes Bravo — and spaces are shown as " / " so word boundaries stay visible. To go the other way, switch to "NATO → Text" and paste code words such as "Sierra Oscar Sierra" to get SOS back.',
  },
  {
    q: 'How does the translator handle numbers?',
    a: 'Digits become the spoken radio forms by default: 1 is Wun, 2 is Too, 3 is Tree, 4 is Fower, 5 is Fife, 8 is Ait and 9 is Niner. Untick "Radio digit pronunciations" if you would rather see the ordinary digit words One, Two, Three and so on.',
  },
  {
    q: 'Does the translator handle punctuation?',
    a: 'No. Punctuation marks and accented or non-Latin characters have no NATO code word, so they are dropped instead of being guessed at, and "G-BXKL" becomes "Golf Bravo X-ray Kilo Lima". For radio figures such as a decimal point, say or type the word itself: Decimal, Hundred, Thousand or Stop.',
  },
  {
    q: 'What does the reverse direction accept?',
    a: 'Code words in any case, separated by spaces, with " / " between words. Common alternative spellings are accepted too — Alpha for Alfa, Juliet for Juliett, Xray or X-ray for X, and Whisky for Whiskey — alongside digit readings such as Wun, Too, Tree, Fower, Fife, Ait and Niner.',
  },
  {
    q: 'Is it the same as a NATO phonetic alphabet decoder or generator?',
    a: 'Yes. Translator, converter, encoder, generator and decoder all describe the same arithmetic; the only difference is which direction a tool opens in. This one does both, and the Swap button flips the direction while carrying your result across.',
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

const TERMS: Array<[string, string, string]> = [
  ['Translator', 'Both directions', 'The everyday name; this page'],
  ['Converter', 'Both directions', 'Same job, more common in tool lists'],
  ['Encoder', 'Text → code words', 'The technical name for the encoding direction'],
  ['Decoder', 'Code words → text', 'What you need when you have a readout to decode'],
  ['Generator', 'Text → code words', 'Usually adds copy or audio buttons'],
];

const EXAMPLES: Array<[string, string, string]> = [
  ['SOS', 'Sierra Oscar Sierra', 'Distress call spelled out'],
  ['MAYDAY', 'Mike Alfa Yankee Delta Alfa Yankee', 'International distress word'],
  ['HELLO WORLD', 'Hotel Echo Lima Lima Oscar / Whiskey Oscar Romeo Lima Delta', 'Note the " / " for the word gap'],
  ['G-BXKL', 'Golf Bravo X-ray Kilo Lima', 'Aircraft registration; the hyphen is not spoken'],
  ['B39', 'Bravo Tree Niner', 'Letter then two digits, read one at a time'],
];

export default function NatoTranslatorPage() {
  return (
    <div className="py-12 px-4 max-w-5xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="text-4xl font-bold text-white text-center mb-4">
        NATO Phonetic Alphabet Translator
      </h1>
      <p className="text-gray-400 text-center max-w-3xl mx-auto mb-8">
        Convert plain text to NATO phonetic code words, or decode code words back to letters. Digits
        use their radio pronunciations, word gaps are kept, and everything runs in your browser —
        nothing is sent to a server.
      </p>

      <NatoSectionNav current="/nato-phonetic-alphabet-translator" />

      <section className="mb-14">
        <NatoTranslator initialDirection="encode" />
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">How to Translate, in Three Steps</h2>
        <ol className="text-gray-300 space-y-3 list-decimal list-inside leading-relaxed">
          <li>
            <strong className="text-white">Pick a direction.</strong> Text → NATO opens by default.
            Switch to NATO → Text if you already have code words, or press Swap to flip the
            direction and carry the current result across to check a round trip.
          </li>
          <li>
            <strong className="text-white">Type or paste.</strong> The result updates as you type —
            there is no convert button.
          </li>
          <li>
            <strong className="text-white">Copy or listen.</strong> Copy result puts the output on
            your clipboard. Play audio reads it aloud with your browser&apos;s speech voice, which
            is handy for hearing the rhythm of the code words before you use them on a call.
          </li>
        </ol>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">What the Translator Does with Your Text</h2>
        <div className="space-y-3 text-gray-300 leading-relaxed">
          <p>
            <strong className="text-white">Letters</strong> become their NATO code words, keeping
            case irrelevant: &quot;abc&quot; and &quot;ABC&quot; both become &quot;Alfa Bravo
            Charlie&quot;.
          </p>
          <p>
            <strong className="text-white">Spaces</strong> become &quot; / &quot; so you can see
            where one word ends and the next begins. This is the same convention used on the{' '}
            <Link href="/" className="text-blue-400 hover:text-blue-300 underline">
              Morse code translator
            </Link>
            .
          </p>
          <p>
            <strong className="text-white">Digits</strong> become radio pronunciations: {' '}
            <span className="font-mono text-sm">1 → Wun, 2 → Too, 3 → Tree, 4 → Fower, 5 → Fife,
            8 → Ait, 9 → Niner</span>. Turn the checkbox off to get the plain digit words instead.
          </p>
          <p>
            <strong className="text-white">Everything else</strong> — punctuation, symbols, emoji
            and accented letters — has no code word and is dropped rather than approximated, so the
            output is always a valid sequence of NATO words.
          </p>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">Translator, Converter, Decoder, Generator</h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          The words are used interchangeably in search results, and the tools behind them are
          usually the same code. The only real difference is which direction opens by default:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-800 rounded-lg overflow-hidden">
            <thead className="bg-gray-800 text-gray-200">
              <tr>
                <th className="px-4 py-3 text-left">Term</th>
                <th className="px-4 py-3 text-left">Direction</th>
                <th className="px-4 py-3 text-left">When to use it</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              {TERMS.map(([term, dir, note]) => (
                <tr key={term} className="border-t border-gray-800">
                  <td className="px-4 py-2 font-medium text-white">{term}</td>
                  <td className="px-4 py-2 font-mono text-xs">{dir}</td>
                  <td className="px-4 py-2 text-gray-400">{note}</td>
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
                <th className="px-4 py-3 text-left">Input</th>
                <th className="px-4 py-3 text-left">NATO output</th>
                <th className="px-4 py-3 text-left">Note</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              {EXAMPLES.map(([input, output, note]) => (
                <tr key={input} className="border-t border-gray-800">
                  <td className="px-4 py-2 font-mono text-white whitespace-nowrap">{input}</td>
                  <td className="px-4 py-2 text-green-400 font-mono text-xs">{output}</td>
                  <td className="px-4 py-2 text-gray-400 text-xs">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          To decode, paste the right-hand column into the NATO → Text direction. &quot;Bravo Tree
          Niner&quot; comes back as B39.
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
            ['/nato-phonetic-alphabet', 'NATO Phonetic Alphabet', 'Overview, chart and history'],
            ['/nato-phonetic-alphabet-chart', 'Printable Chart', 'One-page A–Z reference'],
            ['/nato-phonetic-alphabet-quiz', 'Quiz', 'Practise the code words'],
            ['/nato-phonetic-alphabet-numbers', 'Numbers', 'Radio digits and decimal words'],
            ['/military-alphabet', 'Military Alphabet', 'The same words in military use'],
            ['/aviation-alphabet', 'Aviation Alphabet', 'ICAO alphabet for pilots'],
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
