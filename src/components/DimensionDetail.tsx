'use client';

import { Leaf, Flower2, Wheat, ChevronDown } from 'lucide-react';
import type { MealDimension } from '@/data/mockData';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Leaf,
  Flower2,
  Wheat,
};

const ratingColor: Record<string, string> = {
  great: 'text-zoe-teal',
  good: 'text-zoe-teal',
  moderate: 'text-zoe-blue',
  low: 'text-zoe-warm-gray',
  minimal: 'text-zoe-warm-gray',
};

const ratingBg: Record<string, string> = {
  great: 'bg-zoe-teal-light',
  good: 'bg-zoe-teal-light',
  moderate: 'bg-zoe-blue-light',
  low: 'bg-zoe-sand',
  minimal: 'bg-zoe-sand',
};

interface DimensionDetailProps {
  dimension: MealDimension;
  isOpen: boolean;
  onToggle: () => void;
}

export default function DimensionDetail({
  dimension,
  isOpen,
  onToggle,
}: DimensionDetailProps) {
  const Icon = iconMap[dimension.iconName];

  return (
    <div className="bg-white rounded-[16px] shadow-zoe overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 p-4 cursor-pointer"
      >
        <div
          className={`w-10 h-10 rounded-full ${ratingBg[dimension.rating]} flex items-center justify-center shrink-0`}
        >
          {Icon && (
            <Icon className={`w-5 h-5 ${ratingColor[dimension.rating]}`} />
          )}
        </div>
        <div className="flex-1 text-left">
          <span className="text-sm font-semibold text-zoe-charcoal">
            {dimension.label}
          </span>
        </div>
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full ${ratingBg[dimension.rating]} ${ratingColor[dimension.rating]}`}
        >
          {dimension.ratingLabel}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-zoe-light-gray transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <p className="px-4 pb-4 text-sm text-zoe-warm-gray leading-relaxed">
            {dimension.explanation}
          </p>
        </div>
      </div>
    </div>
  );
}
