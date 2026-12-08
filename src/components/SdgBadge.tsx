import { getSdgByNumber } from '../data/sdgs';

interface SdgBadgeProps {
  sdgNumber: number;
  size?: 'sm' | 'md' | 'lg';
  showTitle?: boolean;
}

export function SdgBadge({ sdgNumber, size = 'md', showTitle = true }: SdgBadgeProps) {
  const goal = getSdgByNumber(sdgNumber);
  if (!goal) return null;

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1.5',
    md: 'text-xs px-2.5 py-1 gap-2',
    lg: 'text-sm px-3 py-1.5 gap-2',
  }[size];

  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold shadow-xs ${sizeClasses}`}
      style={{
        backgroundColor: goal.color,
        color: goal.textColor,
      }}
      title={`UN SDG ${goal.number}: ${goal.title}`}
    >
      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-black/20 text-[10px] font-bold">
        {goal.number}
      </span>
      {showTitle && <span>SDG {goal.number}: {goal.shortTitle}</span>}
    </span>
  );
}
