import { TimesheetStatus } from "@/types";

type BadgeProps = {
  status?: TimesheetStatus;
  children?: React.ReactNode;
  variant?: "status" | "default";
};

const statusStyles: Record<TimesheetStatus, string> = {
  completed: "bg-green-100 text-green-800",
  incomplete: "bg-yellow-100 text-yellow-800",
  missing: "bg-pink-100 text-pink-800",
};

export default function Badge({
  status,
  children,
  variant = "default",
}: BadgeProps) {
  let baseClasses =
    "rounded-md text-xs font-medium leading-[150%] uppercase px-[10px] py-[2px]";

  let variantClasses = "";

  if (variant === "status" && status) {
    variantClasses = statusStyles[status];
  }

  if (variant === "default") {
    variantClasses =
      "bg-[var(--color-faintBlue)] text-[var(--color-primary-bg)]";
  }

  return (
    <span className={`${baseClasses} ${variantClasses}`}>
      {status ?? children}
    </span>
  );
}
