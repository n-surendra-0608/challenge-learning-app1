interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
}

export function getScoreTheme(score: number) {
  if (score >= 85) {
    return {
      stroke: '#059669', // emerald-600
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      bar: 'bg-emerald-500',
    };
  }
  if (score >= 70) {
    return {
      stroke: '#0284c7', // sky-600
      bg: 'bg-sky-50',
      text: 'text-sky-700',
      border: 'border-sky-200',
      bar: 'bg-sky-500',
    };
  }
  if (score >= 50) {
    return {
      stroke: '#d97706', // amber-600
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-200',
      bar: 'bg-amber-500',
    };
  }
  return {
    stroke: '#e11d48', // rose-600
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    border: 'border-rose-200',
    bar: 'bg-rose-500',
  };
}

export function ScoreRing({ score, size = 128, strokeWidth = 10 }: ScoreRingProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;
  const theme = getScoreTheme(clamped);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 transform">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={theme.stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl font-extrabold tracking-tight text-slate-900">
          {clamped}
        </span>
        <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
          / 100
        </span>
      </div>
    </div>
  );
}
