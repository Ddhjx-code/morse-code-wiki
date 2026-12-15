'use client';

interface PrintButtonProps {
  label?: string;
}

export default function PrintButton({ label = 'Print chart' }: PrintButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 text-white hover:bg-blue-500 transition-colors print:hidden"
    >
      {label}
    </button>
  );
}
