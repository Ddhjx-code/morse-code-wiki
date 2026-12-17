import Link from 'next/link';

const RELATED_LINKS = [
  { href: '/', label: 'Morse Code Translator', desc: 'Convert text to Morse code' },
  { href: '/audio', label: 'Audio Translator', desc: 'Listen to Morse code audio' },
  { href: '/alphabet', label: 'Alphabet A-Z', desc: 'Complete character reference' },
  { href: '/chart', label: 'Printable Chart', desc: 'Download or print reference' },
  { href: '/tattoo-generator', label: 'Tattoo Generator', desc: 'Design Morse code tattoos' },
  { href: '/listen-to-morse-code-transmissions', label: 'Listen Live', desc: 'Real Morse on air and online' },
  { href: '/practice', label: 'Practice Quiz', desc: 'Learn by listening' },
  { href: '/learn', label: 'Learn Morse Code', desc: 'Beginner guide' },
  { href: '/i-love-you', label: 'I Love You', desc: 'Romantic phrase translation' },
  { href: '/sos', label: 'SOS Signal', desc: 'Emergency signal guide' },
  { href: '/morse-code-generator', label: 'Morse Code Generator', desc: 'Generate Morse from text' },
  { href: '/morse-code-translator-to-english', label: 'Morse to English', desc: 'Decode Morse back to text' },
  { href: '/morse-code-converter', label: 'Morse Converter', desc: 'Both directions, with speed and tone' },
  { href: '/text-to-morse-code', label: 'Text to Morse Code', desc: 'Convert plain text into Morse' },
  { href: '/international-morse-code-chart', label: 'International Chart', desc: 'ITU standard reference' },
  { href: '/american-morse-code-chart', label: 'American Morse Chart', desc: 'Historic American Morse' },
  { href: '/morse-code-chart-pdf', label: 'Chart PDF', desc: 'Printable PDF download' },
  { href: '/letters-in-morse-code', label: 'Letters in Morse', desc: 'Every letter with audio' },
  { href: '/numbers', label: 'Numbers in Morse', desc: 'Digits 0-9 reference' },
  { href: '/hello', label: 'Hello in Morse', desc: 'Greeting translation' },
  { href: '/morse-code-bracelet', label: 'Bracelet Patterns', desc: 'Bead counts and spacing' },
  { href: '/morse-code-punctuation', label: 'Punctuation', desc: 'Which marks really exist' },
  { href: '/morse-code-patterns', label: 'Pattern Lookup', desc: 'What a run of dots means' },
  { href: '/morse-code-for-puzzles', label: 'Puzzles and Rooms', desc: 'Morse as an escape-room clue' },
  { href: '/morse-code-questions-and-answers', label: 'Morse Code FAQ', desc: 'Common questions' },
];

function rotateFrom(path: string) {
  const start = RELATED_LINKS.findIndex(l => l.href === path) + 1;
  return [...RELATED_LINKS.slice(start), ...RELATED_LINKS.slice(0, start)];
}

// The three pages this site is actively trying to push get a slot on every page;
// the remaining three rotate so unrelated tools still get discovered.
const PRIORITY = ['/alphabet', '/sos', '/morse-code-translator-to-english'];

export default function RelatedPages({ currentPath }: { currentPath: string }) {
  const rotated = rotateFrom(currentPath).filter(l => l.href !== currentPath);
  const priority = PRIORITY.map(href => rotated.find(l => l.href === href)).filter(
    (l): l is (typeof RELATED_LINKS)[number] => Boolean(l)
  );
  const rest = rotated.filter(l => !PRIORITY.includes(l.href));
  const links = [...priority, ...rest].slice(0, 6);

  return (
    <section className="mt-12 border-t border-gray-800 pt-8">
      <h2 className="text-lg font-bold text-white mb-4">Related Pages</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {links.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className="p-3 bg-gray-900 border border-gray-800 rounded-lg hover:border-gray-600 transition-colors"
          >
            <span className="text-sm font-medium text-white">{link.label}</span>
            <span className="block text-xs text-gray-500 mt-0.5">{link.desc}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
