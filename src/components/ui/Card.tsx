import React from 'react';
import clsx from 'clsx';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: 'sm' | 'md' | 'lg';
  shadow?: boolean;
  muted?: boolean;
}

const paddingClasses = {
  sm: 'p-4 md:p-5',
  md: 'p-5',
  lg: 'p-7',
};

export function Card({
  children,
  className,
  padding = 'md',
  shadow = true,
  muted = false,
  ...props
}: CardProps) {
  return (
    <div
      className={clsx(
        'rounded-[24px] border border-[var(--color-border)]',
        shadow ? 'shadow-[var(--shadow-card)]' : '',
        muted ? 'bg-[var(--color-card-muted)]' : 'bg-[var(--color-card)]',
        paddingClasses[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;

