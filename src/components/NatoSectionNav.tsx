import Link from 'next/link';

export const NATO_LINKS = [
  { href: '/nato-phonetic-alphabet', label: 'Overview' },
  { href: '/nato-phonetic-alphabet-chart', label: 'Chart' },
  { href: '/nato-phonetic-alphabet-translator', label: 'Translator' },
  { href: '/nato-phonetic-alphabet-quiz', label: 'Quiz' },
  { href: '/nato-phonetic-alphabet-numbers', label: 'Numbers' },
  { href: '/military-alphabet', label: 'Military' },
  { href: '/aviation-alphabet', label: 'Aviation' },
];

export default function NatoSectionNav({ current }: { current: string }) {
  return (
    <nav aria-label="NATO phonetic alphabet pages" className="flex flex-wrap gap-2 mb-8">
      {NATO_LINKS.map((link) => {
        const active = link.href === current;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? 'page' : undefined}
            className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
              active
                ? 'bg-green-900/40 border border-green-700 text-green-200'
                : 'bg-gray-900 border border-gray-800 text-gray-300 hover:bg-gray-800 hover:text-white'
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
