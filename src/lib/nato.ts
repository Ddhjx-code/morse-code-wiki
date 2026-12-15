import { CHAR_TO_MORSE } from '@/lib/morse';

/**
 * NATO / ICAO radiotelephony spelling alphabet.
 *
 * Sources:
 * - NATO (nato.int) "The NATO phonetic alphabet": 26 code words, effective 1 March 1956
 * - ICAO / FAA pronunciation table: stress shown in capitals
 * - Digit pronunciations as listed by ICAO Annex 10 / FAA AIM
 */
export interface NatoLetterEntry {
  letter: string;
  word: string;
  pronunciation: string;
  note?: string;
}

export const NATO_LETTERS: NatoLetterEntry[] = [
  { letter: 'A', word: 'Alfa', pronunciation: 'AL-fah', note: 'Spelled Alfa (f, not ph)' },
  { letter: 'B', word: 'Bravo', pronunciation: 'BRAH-voh' },
  { letter: 'C', word: 'Charlie', pronunciation: 'CHAR-lee' },
  { letter: 'D', word: 'Delta', pronunciation: 'DELL-tah' },
  { letter: 'E', word: 'Echo', pronunciation: 'ECK-oh' },
  { letter: 'F', word: 'Foxtrot', pronunciation: 'FOKS-trot' },
  { letter: 'G', word: 'Golf', pronunciation: 'GOLF' },
  { letter: 'H', word: 'Hotel', pronunciation: 'hoh-TELL' },
  { letter: 'I', word: 'India', pronunciation: 'IN-dee-ah' },
  { letter: 'J', word: 'Juliett', pronunciation: 'JEW-lee-ETT', note: 'Spelled Juliett (double t)' },
  { letter: 'K', word: 'Kilo', pronunciation: 'KEY-loh' },
  { letter: 'L', word: 'Lima', pronunciation: 'LEE-mah' },
  { letter: 'M', word: 'Mike', pronunciation: 'MIKE' },
  { letter: 'N', word: 'November', pronunciation: 'no-VEM-ber' },
  { letter: 'O', word: 'Oscar', pronunciation: 'OSS-cah' },
  { letter: 'P', word: 'Papa', pronunciation: 'pah-PAH' },
  { letter: 'Q', word: 'Quebec', pronunciation: 'keh-BECK' },
  { letter: 'R', word: 'Romeo', pronunciation: 'ROW-me-oh' },
  { letter: 'S', word: 'Sierra', pronunciation: 'see-AIR-rah' },
  { letter: 'T', word: 'Tango', pronunciation: 'TANG-go' },
  { letter: 'U', word: 'Uniform', pronunciation: 'YOU-nee-form' },
  { letter: 'V', word: 'Victor', pronunciation: 'VIK-tah' },
  { letter: 'W', word: 'Whiskey', pronunciation: 'WISS-key' },
  { letter: 'X', word: 'X-ray', pronunciation: 'ECKS-ray', note: 'Hyphenated: X-ray' },
  { letter: 'Y', word: 'Yankee', pronunciation: 'YANG-key' },
  { letter: 'Z', word: 'Zulu', pronunciation: 'ZOO-loo' },
];

export interface NatoDigitEntry {
  digit: string;
  word: string;
  /** Spoken form used on the radio, e.g. "Tree" for 3. */
  radio: string;
  pronunciation: string;
  note?: string;
}

export const NATO_DIGITS: NatoDigitEntry[] = [
  { digit: '0', word: 'Zero', radio: 'Zero', pronunciation: 'ZE-RO' },
  { digit: '1', word: 'One', radio: 'Wun', pronunciation: 'WUN' },
  { digit: '2', word: 'Two', radio: 'Too', pronunciation: 'TOO' },
  { digit: '3', word: 'Three', radio: 'Tree', pronunciation: 'TREE', note: 'Tree avoids the "th" sound' },
  { digit: '4', word: 'Four', radio: 'Fower', pronunciation: 'FOW-er' },
  { digit: '5', word: 'Five', radio: 'Fife', pronunciation: 'FIFE', note: 'Fife avoids confusion with "fire"' },
  { digit: '6', word: 'Six', radio: 'Six', pronunciation: 'SIX' },
  { digit: '7', word: 'Seven', radio: 'Seven', pronunciation: 'SEV-en' },
  { digit: '8', word: 'Eight', radio: 'Ait', pronunciation: 'AIT' },
  { digit: '9', word: 'Nine', radio: 'Niner', pronunciation: 'NIN-er', note: 'Niner avoids confusion with the German "nein"' },
];

export interface NatoExtraEntry {
  symbol: string;
  word: string;
  pronunciation: string;
  use: string;
}

/** Extra words used with figures and punctuation in radiotelephony. */
export const NATO_EXTRAS: NatoExtraEntry[] = [
  { symbol: '100', word: 'Hundred', pronunciation: 'HUN-dred', use: 'Whole hundreds, e.g. 800 → AIT HUN-dred' },
  { symbol: '1000', word: 'Thousand', pronunciation: 'TOU-SAND', use: 'Whole thousands, e.g. 3000 → TREE TOU-SAND' },
  { symbol: '.', word: 'Decimal', pronunciation: 'DAY-SEE-MAL', use: 'Decimal point, e.g. 120.3 → WUN TOO ZE-RO DAY-SEE-MAL TREE' },
  { symbol: '. (full stop)', word: 'Stop', pronunciation: 'STOP', use: 'Marks the end of a sentence in radio procedure' },
];

const BY_LETTER: Record<string, NatoLetterEntry> = Object.fromEntries(
  NATO_LETTERS.map((entry) => [entry.letter, entry])
);

const BY_DIGIT: Record<string, NatoDigitEntry> = Object.fromEntries(
  NATO_DIGITS.map((entry) => [entry.digit, entry])
);

function normalizeToken(token: string): string {
  return token.toLowerCase().replace(/[-'’]/g, '');
}

const WORD_TO_LETTER: Record<string, string> = {};
for (const entry of NATO_LETTERS) {
  WORD_TO_LETTER[normalizeToken(entry.word)] = entry.letter;
}

// Accepted spellings that are not the official ICAO word but appear in real use.
const LETTER_ALIASES: Record<string, string> = {
  alpha: 'A',
  juliet: 'J',
  whisky: 'W',
  xray: 'X',
};

const WORD_TO_TOKEN: Record<string, string> = {};
for (const entry of NATO_DIGITS) {
  WORD_TO_TOKEN[normalizeToken(entry.word)] = entry.digit;
  WORD_TO_TOKEN[normalizeToken(entry.radio)] = entry.digit;
}
// Common spellings people type when decoding digit readouts.
WORD_TO_TOKEN.fower = '4';
WORD_TO_TOKEN.four = '4';
WORD_TO_TOKEN.ait = '8';
WORD_TO_TOKEN.eight = '8';
WORD_TO_TOKEN.niner = '9';
WORD_TO_TOKEN.nine = '9';

/**
 * Convert plain text into NATO code words.
 * Letters and digits become code words; spaces become " / "; punctuation and
 * unsupported characters are dropped rather than guessed at.
 */
export function textToNato(text: string, options: { radioDigits?: boolean } = {}): string {
  const radioDigits = options.radioDigits ?? true;
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => {
      const out: string[] = [];
      for (const char of Array.from(word)) {
        const upper = char.toUpperCase();
        const letter = BY_LETTER[upper];
        if (letter) {
          out.push(letter.word);
          continue;
        }
        const digit = BY_DIGIT[upper];
        if (digit) {
          out.push(radioDigits ? digit.radio : digit.word);
        }
      }
      return out.join(' ');
    })
    .filter(Boolean)
    .join(' / ');
}

function lookupNatoToken(token: string): string {
  const key = normalizeToken(token);
  if (WORD_TO_LETTER[key]) return WORD_TO_LETTER[key];
  if (LETTER_ALIASES[key]) return LETTER_ALIASES[key];
  if (WORD_TO_TOKEN[key]) return WORD_TO_TOKEN[key];
  return '';
}

/**
 * Convert NATO code words back into plain text.
 * Accepts " / " (or "/") between words, any case, and common variants such as
 * Alpha, Juliet, Xray, Wun/Too/Tree/Fower/Fife/Niner.
 */
export function natoToText(input: string): string {
  const preprocessed = input
    .replace(/\r\n?/g, '\n')
    .replace(/\bx[\s-]?ray\b/gi, 'xray');

  return preprocessed
    .split(/\s*[\/|]\s*|\n+/)
    .map((chunk) =>
      chunk
        .split(/[\s,]+/)
        .filter(Boolean)
        .map(lookupNatoToken)
        .filter(Boolean)
        .join('')
    )
    .filter(Boolean)
    .join(' ');
}

export function getNatoLetter(letter: string): NatoLetterEntry | undefined {
  return BY_LETTER[letter.toUpperCase()];
}

export function getNatoDigit(digit: string): NatoDigitEntry | undefined {
  return BY_DIGIT[digit];
}

/** International Morse pattern for a letter or digit, rendered as · and −. */
export function natoMorse(char: string): string {
  const code = CHAR_TO_MORSE[char.toUpperCase()] || '';
  return code.replace(/\./g, '·').replace(/-/g, '−');
}
