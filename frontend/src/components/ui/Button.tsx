import React, { forwardRef } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: LucideIcon | React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      loading = false,
      disabled,
      fullWidth = false,
      icon: Icon,
      children,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed select-none active:translate-y-[1.5px]';

    const variantStyles: Record<ButtonVariant, string> = {
      primary:
        'bg-gradient-to-b from-teal-600 to-primary text-white border-b-[3px] border-teal-900/60 hover:brightness-105 active:border-b focus:ring-primary/40 shadow-[0_6px_14px_-4px_rgba(15,118,110,0.45),inset_0_1px_0_rgba(255,255,255,0.22)]',
      secondary:
        'bg-gradient-to-b from-indigo-500 to-secondary text-white border-b-[3px] border-indigo-900/60 hover:brightness-105 active:border-b focus:ring-secondary/40 shadow-[0_6px_14px_-4px_rgba(79,70,229,0.45),inset_0_1px_0_rgba(255,255,255,0.22)]',
      danger:
        'bg-gradient-to-b from-rose-500 to-danger text-white border-b-[3px] border-rose-900/60 hover:brightness-105 active:border-b focus:ring-danger/40 shadow-[0_6px_14px_-4px_rgba(225,29,72,0.45),inset_0_1px_0_rgba(255,255,255,0.22)]',
      outline:
        'border border-slate-300 border-b-[3px] border-b-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-400 active:border-b focus:ring-primary/30 shadow-[0_4px_10px_-4px_rgba(15,23,42,0.1),inset_0_1px_0_rgba(255,255,255,0.9)]',
      ghost:
        'text-slate-600 hover:bg-slate-100/90 hover:text-slate-900 focus:ring-slate-300',
    };

    const sizeStyles: Record<ButtonSize, string> = {
      sm: 'text-xs px-3 py-1.5 gap-1.5 h-8',
      md: 'text-sm px-4 py-2 gap-2 h-10',
      lg: 'text-base px-5 py-2.5 gap-2.5 h-12',
    };

    const renderIcon = () => {
      if (loading) {
        return (
          <span className="animate-spin inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
        );
      }
      if (!Icon) return null;
      if (React.isValidElement(Icon)) {
        return Icon;
      }
      const IconComponent = Icon as React.ComponentType<{ className?: string }>;
      return <IconComponent className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />;
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          className
        )}
        {...props}
      >
        {renderIcon()}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
