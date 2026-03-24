'use client';

import { Zap, SmilePlus, BatteryLow, Cloud } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  SmilePlus,
  BatteryLow,
  Cloud,
};

interface FeelingOptionProps {
  id: string;
  label: string;
  iconName: string;
  selected: boolean;
  onSelect: () => void;
}

export default function FeelingOption({
  label,
  iconName,
  selected,
  onSelect,
}: FeelingOptionProps) {
  const Icon = iconMap[iconName];

  return (
    <button
      onClick={onSelect}
      className={`flex flex-col items-center justify-center gap-2 p-5 rounded-[16px] border-2 transition-all duration-200 cursor-pointer active:scale-[0.97] ${
        selected
          ? 'border-zoe-teal bg-zoe-teal-light'
          : 'border-zoe-sand-dark/50 bg-white'
      }`}
    >
      {Icon && (
        <Icon
          className={`w-6 h-6 ${selected ? 'text-zoe-teal' : 'text-zoe-warm-gray'}`}
        />
      )}
      <span
        className={`text-sm font-medium ${selected ? 'text-zoe-teal' : 'text-zoe-charcoal'}`}
      >
        {label}
      </span>
    </button>
  );
}
