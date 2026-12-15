'use client';

import { useCallback, useEffect, useState } from 'react';

interface NatoSpeechButtonProps {
  text: string;
  label?: string;
  className?: string;
}

/**
 * Speaks a word or phrase with the browser's speech synthesis.
 * Quality depends on the voices installed on the device; the chart is still
 * usable with the written pronunciations when no voice is available.
 */
export default function NatoSpeechButton({
  text,
  label = 'Play audio',
  className = '',
}: NatoSpeechButtonProps) {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    setSupported(typeof window !== 'undefined' && 'speechSynthesis' in window);
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speak = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 0.85;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, [text]);

  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={speak}
      aria-label={`${label}: ${text}`}
      title={`${label}: ${text}`}
      className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs border border-gray-700 bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors ${className}`}
    >
      <span aria-hidden="true">▶</span>
      <span>{speaking ? 'Speaking…' : 'Play'}</span>
    </button>
  );
}
