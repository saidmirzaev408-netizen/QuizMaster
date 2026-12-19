/**
 * DonutChart Component
 * Crisp emerald circular progress ring matching the "60% Played" card in the reference screenshot.
 */
export default function DonutChart({
  percentage,
  label = 'Played',
  size = 180,
  strokeWidth = 9,
  forceEmerald = false
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, percentage));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  const strokeColor = forceEmerald
    ? '#16B37D'
    : clamped >= 50
    ? '#16B37D'
    : clamped >= 35
    ? '#F59E0B'
    : '#EF4444';

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90 transform">
        {/* Background track circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-[#E4E7ED] dark:text-slate-700"
        />
        {/* Foreground clockwise progress arc */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.7s ease-out' }}
        />
      </svg>

      {/* Center percentage & subtitle */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span
          className="text-[26px] font-bold leading-none"
          style={{ color: strokeColor }}
        >
          {clamped}%
        </span>
        <span className="text-sm font-medium text-slate-600 dark:text-slate-300 mt-1.5">
          {label}
        </span>
      </div>
    </div>
  );
}
