import { Input } from "@/components/ui/Input";

export function EquipmentFilters() {
  return (
    <form className="mb-6 grid gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
      <Input label="Поиск" name="query" placeholder="Например, генератор" />
      <Input label="Местоположение" name="location" placeholder="Город" />
      <button
        className="min-h-11 rounded-lg border border-slate-300 px-5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        type="submit"
      >
        Найти
      </button>
    </form>
  );
}
