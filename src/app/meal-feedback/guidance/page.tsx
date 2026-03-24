'use client';

import { useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';
import GuidanceCard from '@/components/GuidanceCard';
import Button from '@/components/Button';
import { useFeedback } from '@/context/FeedbackContext';
import { mockMeal } from '@/data/mockData';
import { generateGuidance } from '@/lib/guidanceEngine';

export default function GuidancePage() {
  const router = useRouter();
  const { feelings, eatingContext, reset } = useFeedback();

  const guidance = generateGuidance({
    feelings,
    eatingContext,
    dimensions: mockMeal.dimensions,
  });

  const handleDone = () => {
    reset();
    router.push('/meal-feedback');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <NavBar title="Your Guidance" />

      {/* Header */}
      <div className="px-5 pt-2 pb-5 animate-fade-in-up">
        <h2 className="text-lg font-semibold text-zoe-charcoal">
          {guidance.header}
        </h2>
      </div>

      {/* Guidance Cards */}
      <div className="px-5 space-y-4">
        {guidance.cards.map((card, i) => (
          <div key={i} style={{ animationDelay: `${i * 0.1}s` }}>
            <GuidanceCard card={card} />
          </div>
        ))}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* CTA */}
      <div className="px-5 pb-8 pt-6">
        <Button onClick={handleDone}>Done</Button>
      </div>
    </div>
  );
}
