import Link from 'next/link';
import NatoQuiz from '@/components/NatoQuiz';
import NatoSectionNav from '@/components/NatoSectionNav';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata({
  path: '/nato-phonetic-alphabet-quiz',
  title: 'NATO Phonetic Alphabet Quiz - Practice & Test Yourself',
  description:
    'Free NATO phonetic alphabet quiz with three modes: letter to code word, code word to letter, and radio digits. Multiple-choice practice with instant feedback and no signup.',
  keywords:
    'nato phonetic alphabet quiz, nato alphabet quiz, phonetic alphabet quiz, nato phonetic alphabet test, phonetic alphabet practice, nato phonetic alphabet practice, military alphabet quiz, phonetic alphabet test',
});

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What does the NATO phonetic alphabet quiz test?',
    a: 'It has three modes. Letter → Code word shows a letter such as B and asks you to pick Bravo from four choices. Code word → Letter does the reverse, showing Sierra and asking which letter it stands for. Digit → Radio word shows a digit such as 9 and asks for its spoken radio form, Niner.',
  },
  {
    q: 'Is the score saved?',
    a: 'No. The score counts correct answers over attempts since you pressed Start, in the current session only. Restarting resets it to zero, and reloading the page clears it. Nothing is stored in your browser and there is no account.',
  },
  {
    q: 'How many questions are in a round?',
    a: 'A round keeps going until you press Restart. Each question is drawn at random from the 26 letters or 10 digits for the mode you selected, so the same letter can come up more than once — answering it twice is still useful practice.',
  },
  {
    q: 'How do I learn the NATO alphabet faster?',
    a: 'Learn it in small groups and say each code word aloud rather than reading it silently. Spell your own name, street and postcode with it, and focus on the pairs most often misheard on a phone line: B and D, M and N, P and T. Practise the altered digits separately: TREE, FIFE and NINER are the ones people slip on.',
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

export default function NatoQuizPage() {
  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <h1 className="text-4xl font-bold text-white text-center mb-4">NATO Phonetic Alphabet Quiz</h1>
      <p className="text-gray-400 text-center max-w-2xl mx-auto mb-8">
        Test yourself on the 26 code words and the radio digits. Pick a mode, choose from four
        options and get the answer immediately — a wrong guess shows the correct word.
      </p>

      <NatoSectionNav current="/nato-phonetic-alphabet-quiz" />

      <section className="mb-14">
        <NatoQuiz />
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">How This Quiz Works</h2>
        <p className="text-gray-400 mb-4">
          Written out so nothing is a surprise mid-round. These describe what the page actually does.
        </p>
        <ul className="space-y-3 text-gray-400">
          <li>
            <strong className="text-white">Three modes, one question at a time.</strong> Letter →
            Code word, Code word → Letter, and Digit → Radio word. Switching mode stops the current
            round and resets the score.
          </li>
          <li>
            <strong className="text-white">Four choices per question.</strong> One is right and
            three are drawn from the rest of the same set, in random order. You can only answer
            once per question.
          </li>
          <li>
            <strong className="text-white">Immediate feedback.</strong> The correct option turns
            green, a wrong pick turns red and the right answer is shown. The next question appears
            about a second later.
          </li>
          <li>
            <strong className="text-white">Session-only score.</strong> The score reads correct
            answers over attempts since you pressed Start. Restart resets it; reloading the page
            clears it. Nothing is stored in your browser.
          </li>
          <li>
            <strong className="text-white">Random questions.</strong> Each question is drawn at
            random from the full set for the mode, so a letter can come round again — that is
            repetition, not a bug.
          </li>
        </ul>
      </section>

      <section className="mb-14">
        <h2 className="text-2xl font-bold text-white mb-4">Five Ways to Memorise the Code Words</h2>
        <ol className="text-gray-300 space-y-3 list-decimal list-inside leading-relaxed">
          <li>
            <strong className="text-white">Learn in chunks of five.</strong> Alfa Bravo Charlie
            Delta Echo, then Foxtrot Golf Hotel India Juliett, and so on. Four small chunks are
            easier to hold than one list of 26.
          </li>
          <li>
            <strong className="text-white">Say them out loud.</strong> The alphabet is spoken, not
            written. Read the{' '}
            <Link href="/nato-phonetic-alphabet-chart" className="text-blue-400 hover:text-blue-300 underline">
              chart
            </Link>{' '}
            and pronounce each word with the stress on the capitalised syllable.
          </li>
          <li>
            <strong className="text-white">Spell your own details.</strong> Say your name, street
            and booking references letter by letter. Personal strings stick faster than a list.
          </li>
          <li>
            <strong className="text-white">Drill the confusable pairs.</strong> B and D, M and N,
            P and T are the pairs that get misheard on a phone line. Group them and alternate
            between them.
          </li>
          <li>
            <strong className="text-white">Treat the digits as a separate list.</strong> TREE,
            FIFE, FOWER, AIT and NINER are the altered ones. Run the Digit → Radio word mode
            until those five feel automatic.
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
            ['/nato-phonetic-alphabet', 'NATO Phonetic Alphabet', 'Full chart with pronunciation and audio'],
            ['/nato-phonetic-alphabet-chart', 'Printable Chart', 'One-page reference to study from'],
            ['/nato-phonetic-alphabet-translator', 'Translator', 'Convert text to code words'],
            ['/nato-phonetic-alphabet-numbers', 'Numbers', 'Radio digits and decimal words'],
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
