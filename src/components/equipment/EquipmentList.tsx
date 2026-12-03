import { EquipmentCard } from "@/components/equipment/EquipmentCard";
import type { Equipment } from "@/types/equipment";

type EquipmentListProps = {
  items: Equipment[];
};

export function EquipmentList({ items }: EquipmentListProps) {
  if (items.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-slate-600">
        Оголошення з’являться тут після підключення каталогу.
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
