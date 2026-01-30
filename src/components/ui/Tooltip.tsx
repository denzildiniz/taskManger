import React from "react";

type TooltipPosition = "top" | "bottom";

type TooltipProps = {
  text: string;
  children: React.ReactNode;
  position?: TooltipPosition;
};

export default function Tooltip({
  text,
  children,
  position = "bottom",
}: TooltipProps) {
  const isTop = position === "top";

  return (
    <div className="relative inline-flex items-center group">
      {children}

      <div
        className={`absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[var(--color-title)] text-white text-xs px-3 py-1.5 opacity-0 pointer-events-none transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-1 shadow-lg z-[1000] ${isTop ? "bottom-full mb-2" : "top-full mt-2"}`}
      >
        {text}

        <div
          className={`absolute left-1/2 -translate-x-1/2 w-2 h-2 bg-[var(--color-title)] rotate-45 ${isTop ? "-bottom-1" : "top-[-3px]"}`}
        />
      </div>
    </div>
  );
}
