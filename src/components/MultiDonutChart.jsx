/**
 * MultiDonutChart Component
 * Multi-segment colorful donut chart with percentage labels on each slice
 * and a 2x2 category legend below — matching the bottom-left card in the reference screenshot.
 */
export default function MultiDonutChart({ segments = [] }) {
  const size = 186;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 61;
  const strokeWidth = 34;
  const circumference = 2 * Math.PI * radius;

  const total = segments.reduce((sum, seg) => sum + seg.value, 0);

  // Build slice geometry clockwise starting from 12 o'clock (-90deg)
  let cumulativeFraction = 0;
  const slices =
    total > 0
      ? segments.map((seg) => {
          const fraction = seg.value / total;
          const pct = Math.round(fraction * 100);
          const dashLength = Math.max(0, fraction * circumference - (fraction < 1 ? 1.2 : 0));
          const dashOffset = -cumulativeFraction * circumference;

          // Midpoint angle for placing the white percentage label inside the slice
          const midAngle = -Math.PI / 2 + (cumulativeFraction + fraction / 2) * 2 * Math.PI;
          const labelX = cx + radius * Math.cos(midAngle);
          const labelY = cy + radius * Math.sin(midAngle);

          cumulativeFraction += fraction;

          return {
            ...seg,
            fraction,
            pct,
            dashLength,
            dashOffset,
            labelX,
            labelY
          };
        })
      : [];

  return (
    <div className="flex flex-col items-center">
      <div className="relative inline-flex items-center justify-center">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {total === 0 ? (
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="transparent"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              className="text-slate-200 dark:text-slate-700"
            />
          ) : (
            <>
              {/* Rotated group so strokeDashoffset starts at 12 o'clock */}
              <g transform={`rotate(-90 ${cx} ${cy})`}>
                {slices.map((slice) =>
                  slice.value > 0 ? (
                    <circle
                      key={slice.id}
                      cx={cx}
                      cy={cy}
                      r={radius}
                      fill="transparent"
                      stroke={slice.color}
                      strokeWidth={strokeWidth}
                      strokeDasharray={`${slice.dashLength} ${circumference}`}
                      strokeDashoffset={slice.dashOffset}
                      style={{ transition: 'all 0.5s ease-out' }}
                    />
                  ) : null
                )}
              </g>

              {/* Percentage labels upright on top of each slice */}
              {slices.map((slice) =>
                slice.pct >= 4 ? (
                  <text
                    key={`lbl-${slice.id}`}
                    x={slice.labelX}
                    y={slice.labelY}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#FFFFFF"
                    fontSize="10"
                    fontWeight="700"
                  >
                    {slice.pct}%
                  </text>
                ) : null
              )}
            </>
          )}
        </svg>
      </div>

      {/* 2x2 Colored Dot Legend matching reference image */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 mt-4 text-xs">
        {segments.map((seg) => (
          <div key={seg.id} className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: seg.color }}
            />
            <span className="text-slate-600 dark:text-slate-300 font-medium whitespace-nowrap">
              <strong className="text-slate-800 dark:text-white font-bold">{seg.value}</strong>{' '}
              {seg.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

