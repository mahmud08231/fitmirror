import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'dark' | 'outline' | 'bronze' | 'light';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
}

const variants = {
  dark: 'bg-ink text-white hover:bg-bronze border border-ink hover:border-bronze',
  outline: 'bg-transparent text-ink border border-ink/20 hover:border-bronze hover:text-bronze',
  bronze: 'bg-bronze text-white border border-bronze hover:bg-ink hover:border-ink',
  light: 'bg-white text-ink border border-white hover:bg-stone',
};

const sizes = {
  sm: 'px-4 py-2.5 text-xs',
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-4 text-sm',
};

export function Button({ variant = 'dark', size = 'md', icon, className = '', children, ...props }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-bronze disabled:cursor-not-allowed disabled:opacity-45 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
      {icon}
    </button>
  );
}
