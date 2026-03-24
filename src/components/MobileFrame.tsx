'use client';

import type { ReactNode } from 'react';

export default function MobileFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex justify-center bg-zoe-sand-dark/30">
      <div className="w-full max-w-[390px] min-h-screen bg-zoe-cream relative overflow-x-hidden">
        {children}
      </div>
    </div>
  );
}
