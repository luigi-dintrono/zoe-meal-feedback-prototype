import { FeedbackProvider } from '@/context/FeedbackContext';
import MobileFrame from '@/components/MobileFrame';

export default function MealFeedbackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FeedbackProvider>
      <MobileFrame>{children}</MobileFrame>
    </FeedbackProvider>
  );
}
