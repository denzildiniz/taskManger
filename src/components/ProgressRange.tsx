export function ProgressRange({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  const percentage = Math.min(Math.round((current / total) * 100), 100);

  const getBarColor = () => {
    if (current < 15) return "bg-red-500";
    if (current < 40) return "bg-orange-400";
    if (current === 40) return "bg-green-500";
    return "bg-red-500";
  };

  return (
    <div className="flex flex-col items-end gap-2">
      {/* Percentage */}
      <span className="text-sm font-medium text-gray-500">{percentage}%</span>

      {/* Progress Container */}
      <div className="relative w-56">
        {/* Tooltip (always centered) */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2">
          <div className="relative bg-white px-3 py-1 rounded-md shadow text-sm font-medium leading-[150%] text-[var(--color-title)] whitespace-nowrap">
            {current}/{total} hrs
            <div
              className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-0 h-0
              border-l-6 border-r-6 border-t-6
              border-l-transparent border-r-transparent border-t-white"
            />
          </div>
        </div>

        {/* Bar */}
        <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
          <div
            className={`h-full ${getBarColor()} rounded-full transition-all duration-300`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}
