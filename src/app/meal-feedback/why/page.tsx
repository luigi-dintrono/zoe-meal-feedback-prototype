'use client';

import { useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';
import DimensionDetail from '@/components/DimensionDetail';
import Button from '@/components/Button';
import { useFeedback } from '@/context/FeedbackContext';
import { mockMeal } from '@/data/mockData';

export default function WhyPage() {
  const router = useRouter();
  const { expandedDimensions, toggleDimension } = useFeedback();

  return (
    <div className="flex flex-col min-h-screen">
      <NavBar title="Your Meal Breakdown" />

      <div className="px-5 pt-2 pb-4">
        <p className="text-sm text-zoe-warm-gray leading-relaxed">
          Here&apos;s how we assessed your meal across three key dimensions.
        </p>
      </div>

      {/* Dimension Accordions */}
      <div className="px-5 space-y-3 animate-fade-in-up">
        {mockMeal.dimensions.map((dim) => (
          <DimensionDetail
            key={dim.id}
            dimension={dim}
            isOpen={expandedDimensions.includes(dim.id)}
            onToggle={() => toggleDimension(dim.id)}
          />
        ))}
      </div>

      {/* Learn more link */}
      <div className="px-5 pt-6">
        <button className="text-sm text-zoe-teal font-medium underline underline-offset-2 cursor-pointer">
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
