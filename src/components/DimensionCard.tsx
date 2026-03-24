import { Leaf, Flower2, Wheat } from 'lucide-react';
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

export default function DimensionCard({ dimension }: { dimension: MealDimension }) {
  const Icon = iconMap[dimension.iconName];

  return (
    <div className="flex-1 bg-white rounded-[16px] p-4 shadow-zoe text-center flex flex-col items-center gap-2">
      <div className={`w-10 h-10 rounded-full ${ratingBg[dimension.rating]} flex items-center justify-center`}>
        {Icon && <Icon className={`w-5 h-5 ${ratingColor[dimension.rating]}`} />}
      </div>
      <span className="text-xs font-medium text-zoe-warm-gray leading-tight">
        {dimension.label}
      </span>
      <span className={`text-sm font-semibold ${ratingColor[dimension.rating]}`}>
        {dimension.ratingLabel}
      </span>
    </div>
  );
}
