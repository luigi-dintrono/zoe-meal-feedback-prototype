'use client';

import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';
import NavBar from '@/components/NavBar';
import GuidanceCard from '@/components/GuidanceCard';
import Button from '@/components/Button';
import { useFeedback } from '@/context/FeedbackContext';
import { mockMeal } from '@/data/mockData';
import { generateGuidance } from '@/lib/guidanceEngine';

const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const streakDays = [true, true, true, true, false, false, false];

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

      {/* Mindful Eating Streak */}
      <div className="px-5 pt-6 animate-fade-in-up text-center" style={{ animationDelay: '0.3s' }}>
        <p className="text-2xl font-bold text-zoe-charcoal mb-3">4</p>
        <div className="flex justify-center gap-3">
          {days.map((day, i) => (
            <div key={day} className="flex flex-col items-center gap-1">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center ${
                  streakDays[i] ? 'bg-amber-400' : 'bg-zoe-sand-dark/40'
                }`}
              >
                {streakDays[i] && <Check className="w-3 h-3 text-zoe-charcoal" strokeWidth={3} />}
              </div>
              <span className="text-[10px] text-zoe-warm-gray">{day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* CTA */}
      <div className="px-5 pb-8 pt-6">
        <Button onClick={handleDone}>Continue</Button>
      </div>
    </div>
  );
}
