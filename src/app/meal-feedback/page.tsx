'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import DimensionDetail from '@/components/DimensionDetail';
import Button from '@/components/Button';
import { useFeedback } from '@/context/FeedbackContext';
import { mockMeal } from '@/data/mockData';

export default function MealCapturePage() {
  const router = useRouter();
  const { expandedDimensions, toggleDimension } = useFeedback();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="px-5 pt-4 pb-2">
        <p className="text-xs font-medium text-zoe-warm-gray tracking-wide uppercase">
          Meal logged
        </p>
      </div>

      {/* Meal Photo */}
      <div className="px-5">
        <div className="relative w-full aspect-[4/3] rounded-[24px] overflow-hidden shadow-zoe-lg">
          <Image
            src={mockMeal.imageUrl}
            alt={mockMeal.name}
            fill
            className="object-cover"
            priority
            unoptimized
          />
        </div>
      </div>

      {/* Meal Info */}
      <div className="px-5 pt-4">
        <h2 className="text-lg font-semibold text-zoe-charcoal">
          {mockMeal.name}
        </h2>
        <p className="text-sm text-zoe-warm-gray mt-0.5">
          {mockMeal.timestamp} &middot;{' '}
          {mockMeal.mealType.charAt(0).toUpperCase() + mockMeal.mealType.slice(1)}
        </p>
      </div>

      {/* Dimension Accordions */}
      <div className="px-5 pt-5">
        <p className="text-sm text-zoe-warm-gray leading-relaxed mb-3">
          Here&apos;s how we assessed your meal across three key dimensions.
        </p>
        <div className="space-y-3">
          {mockMeal.dimensions.map((dim) => (
            <DimensionDetail
              key={dim.id}
              dimension={dim}
              isOpen={expandedDimensions.includes(dim.id)}
              onToggle={() => toggleDimension(dim.id)}
            />
          ))}
        </div>
        <button className="mt-4 text-sm text-zoe-teal font-medium underline underline-offset-2 cursor-pointer">
          Learn more about how we assess meals
        </button>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* CTA */}
      <div className="px-5 pb-8 pt-6">
        <Button onClick={() => router.push('/meal-feedback/check-in')}>
          Continue
        </Button>
      </div>
    </div>
  );
}
