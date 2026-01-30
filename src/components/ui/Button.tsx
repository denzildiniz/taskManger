import { ButtonHTMLAttributes } from "react";

type ButtonVariant = "filled" | "outlined" | "ghost";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  variant?: ButtonVariant;
  className?: string;
}

const baseClass =
  "h-[44px] rounded-lg text-sm font-medium leading-[150%] transition disabled:opacity-60 cursor-pointer";

const variants: Record<ButtonVariant, string> = {
  filled: "bg-[var(--color-primary)] text-white hover:opacity-90",

  outlined:
    "border border-[var(--color-baseGrey)] text-[var(--color-title)] bg-transparent hover:bg-white/50 hover:text-[var(--color-title)]/80",

  ghost:
    "border border-gray-300 text-gray-700 bg-transparent hover:bg-gray-100",
};

export function Button({
  text,
  variant = "filled",
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`${baseClass} ${variants[variant]} ${className}`}
      {...props}
    >
      {text}
    </button>
  );
}
