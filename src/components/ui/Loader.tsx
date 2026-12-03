type LoaderProps = {
  label?: string;
};

export function Loader({ label = "Завантаження" }: LoaderProps) {
  return (
    <div aria-label={label} aria-live="polite" className="flex items-center gap-3 text-sm text-slate-600" role="status">
      <span className="size-5 animate-spin rounded-full border-2 border-slate-300 border-t-emerald-700" />
      <span>{label}…</span>
    </div>
  );
}
