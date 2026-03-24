import {
  Leaf,
  Flower2,
  Zap,
  SmilePlus,
  BatteryLow,
  Cloud,
  Clock,
  Users,
  MapPin,
  Lightbulb,
} from 'lucide-react';
import type { GuidanceCard as GuidanceCardType } from '@/data/mockData';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Leaf,
  Flower2,
  Zap,
  SmilePlus,
  BatteryLow,
  Cloud,
  Clock,
  Users,
  MapPin,
  Lightbulb,
};

export default function GuidanceCard({ card }: { card: GuidanceCardType }) {
  const Icon = iconMap[card.iconName];

  return (
    <div className="bg-white rounded-[16px] p-5 shadow-zoe animate-fade-in-up">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-zoe-teal-light flex items-center justify-center shrink-0 mt-0.5">
          {Icon && <Icon className="w-5 h-5 text-zoe-teal" />}
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-zoe-charcoal mb-1.5">
            {card.title}
          </h3>
          <p className="text-sm text-zoe-warm-gray leading-relaxed">
            {card.body}
          </p>
        </div>
      </div>
    </div>
  );
}
