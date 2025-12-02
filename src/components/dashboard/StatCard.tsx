import clsx from 'clsx';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  icon?: React.ReactNode;
  accent?: 'primary' | 'success' | 'warning';
}

const accentClasses = {
  primary: 'from-[#7551FF]/20 to-[#2E8BFD]/20 text-[#7551FF]',
  success: 'from-[#05CD99]/20 to-[#00B8A9]/20 text-[#05CD99]',
  warning: 'from-[#FFB547]/20 to-[#FF7F3F]/20 text-[#FFB547]',
};

export function StatCard({ label, value, change, icon, accent = 'primary' }: StatCardProps) {
  return (
    <div className="stat-card card-animate fade-up-1">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
          {label}
        </p>
        <span
          className={clsx(
            'inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br',
            accentClasses[accent]
          )}
        >
          {icon}
        </span>
      </div>
      <div className="mt-6 flex items-end justify-between">
        <p className="text-4xl font-bold text-[var(--color-text)]">{value}</p>
        {change && (
          <span className="text-sm font-semibold text-[#05CD99] bg-[#05CD99]/10 px-3 py-1 rounded-full">
            {change}
          </span>
        )}
      </div>
    </div>
  );
}

export default StatCard;

