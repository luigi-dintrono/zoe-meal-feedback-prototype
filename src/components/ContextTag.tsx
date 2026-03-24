'use client';

interface ContextTagProps {
  label: string;
  selected: boolean;
  onSelect: () => void;
}

export default function ContextTag({
  label,
  selected,
  onSelect,
}: ContextTagProps) {
  return (
    <button
      onClick={onSelect}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer active:scale-[0.97] ${
        selected
          ? 'bg-zoe-teal text-white'
          : 'bg-white text-zoe-charcoal border border-zoe-sand-dark'
      }`}
    >
      {label}
    </button>
  );
}
