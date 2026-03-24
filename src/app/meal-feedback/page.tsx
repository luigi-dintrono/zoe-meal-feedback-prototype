'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import DimensionCard from '@/components/DimensionCard';
import Button from '@/components/Button';
import { mockMeal } from '@/data/mockData';

export default function MealCapturePage() {
  const router = useRouter();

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
          {/* Fallback gradient if no image */}
          <div className="absolute inset-0 bg-gradient-to-br from-zoe-sand via-zoe-cream to-zoe-sand-dark flex items-center justify-center -z-10">
            <span className="text-4xl">🥗</span>
          </div>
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

      {/* Three Dimension Cards */}
      <div className="px-5 pt-5">
        <div className="flex gap-3">
          {mockMeal.dimensions.map((dim) => (
            <DimensionCard key={dim.id} dimension={dim} />
          ))}
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* CTA */}
      <div className="px-5 pb-8 pt-6 space-y-3">
        <Button onClick={() => router.push('/meal-feedback/why')}>
          Why these ratings?
        </Button>
      </div>
    </div>
  );
}
