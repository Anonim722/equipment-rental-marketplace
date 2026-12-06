import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export function Input({ id, label, error, className = "", ...props }: InputProps) {
  const inputId = id ?? props.name;

  return (
    <label className="block space-y-2 text-sm font-medium text-slate-700" htmlFor={inputId}>
      <span>{label}</span>
      <input
        aria-invalid={error ? true : undefined}
        className={`min-h-11 w-full rounded-lg border bg-white px-3 text-slate-950 outline-none transition focus:ring-2 ${
          error
            ? "border-red-500 focus:ring-red-500/15"
            : "border-slate-300 focus:border-emerald-700 focus:ring-emerald-700/15"
        } ${className}`}
        id={inputId}
        {...props}
      />
      {error && <span className="block text-sm font-normal text-red-600">{error}</span>}
    </label>
  );
}