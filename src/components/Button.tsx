'use client';

import type { ReactNode, ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'skip';
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  fullWidth = true,
  className = '',
  ...props
}: ButtonProps) {
  const base = 'font-semibold transition-all duration-200 cursor-pointer';
  const width = fullWidth ? 'w-full' : '';

  const variants = {
    primary:
      'bg-zoe-charcoal text-white py-4 px-6 rounded-[16px] text-base hover:bg-zoe-charcoal/90 active:scale-[0.98]',
    secondary:
      'bg-white text-zoe-charcoal py-4 px-6 rounded-[16px] text-base border border-zoe-sand-dark hover:bg-zoe-sand/50 active:scale-[0.98]',
    skip: 'text-zoe-warm-gray text-sm underline underline-offset-2 py-2',
  };

  return (
    <button
      className={`${base} ${width} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
