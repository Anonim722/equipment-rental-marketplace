import { EquipmentCard } from "@/components/equipment/EquipmentCard";
import type { Equipment } from "@/types/equipment";

type EquipmentListProps = {
  items: Equipment[];
  emptyText?: string;
};

export function EquipmentList({ items, emptyText = "Обладнання поки немає" }: EquipmentListProps) {
  if (items.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-slate-600">
        {emptyText}
      </p>
    );
  }

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((equipment) => (
        <li key={equipment.id}>
          <EquipmentCard equipment={equipment} />
        </li>
      ))}
    </ul>
  );
}
