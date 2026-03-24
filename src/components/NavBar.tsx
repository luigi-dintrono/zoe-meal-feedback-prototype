'use client';

import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';

interface NavBarProps {
  title: string;
  showBack?: boolean;
}

export default function NavBar({ title, showBack = true }: NavBarProps) {
  const router = useRouter();

  return (
    <div className="flex items-center px-5 py-4 bg-zoe-cream sticky top-0 z-10">
      {showBack ? (
        <button
          onClick={() => router.back()}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-white shadow-zoe -ml-1"
        >
          <ChevronLeft className="w-5 h-5 text-zoe-charcoal" />
        </button>
      ) : (
        <div className="w-9" />
      )}
      <h1 className="flex-1 text-center text-base font-semibold text-zoe-charcoal pr-9">
        {title}
      </h1>
    </div>
  );
}
