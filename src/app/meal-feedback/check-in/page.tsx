'use client';

import { useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';
import FeelingOption from '@/components/FeelingOption';
import ContextTag from '@/components/ContextTag';
import Button from '@/components/Button';
import { useFeedback } from '@/context/FeedbackContext';
import { feelingOptions, contextOptions } from '@/data/mockData';

export default function CheckInPage() {
  const router = useRouter();
  const { feelings, eatingContext, toggleFeeling, toggleContext } =
    useFeedback();

  return (
    <div className="flex flex-col min-h-screen">
      <NavBar title="Check-in" />

      {/* Feelings Section */}
      <div className="px-5 pt-2 animate-fade-in-up">
        <h2 className="text-lg font-semibold text-zoe-charcoal">
          How are you feeling after this meal?
        </h2>
        <p className="text-sm text-zoe-warm-gray mt-1 mb-4">
          Select all that apply — this is optional.
        </p>

        <div className="grid grid-cols-2 gap-3">
          {feelingOptions.map((opt) => (
            <FeelingOption
              key={opt.id}
              id={opt.id}
              label={opt.label}
              iconName={opt.iconName}
              selected={feelings.includes(opt.id)}
              onSelect={() => toggleFeeling(opt.id)}
            />
          ))}
        </div>
      </div>

      {/* Context Section */}
      <div className="px-5 pt-7 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <h2 className="text-base font-semibold text-zoe-charcoal">
          What was your eating context?
        </h2>
        <p className="text-sm text-zoe-warm-gray mt-1 mb-4">
          This helps us give you more relevant guidance.
        </p>

        <div className="flex flex-wrap gap-2">
          {contextOptions.map((opt) => (
            <ContextTag
              key={opt.id}
              label={opt.label}
              selected={eatingContext.includes(opt.id)}
              onSelect={() => toggleContext(opt.id)}
            />
          ))}
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Actions */}
      <div className="px-5 pb-8 pt-6 space-y-2">
        <Button onClick={() => router.push('/meal-feedback/guidance')}>
          Continue
        </Button>
        <div className="text-center">
          <Button
            variant="skip"
            onClick={() => router.push('/meal-feedback/guidance')}
          >
            Skip
          </Button>
        </div>
      </div>
    </div>
  );
}
