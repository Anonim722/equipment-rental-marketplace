import Link from "next/link";

import { formatCurrency } from "@/lib/utils";
import type { Equipment } from "@/types/equipment";

type EquipmentCardProps = {
  equipment: Equipment;
};

export function EquipmentCard({ equipment }: EquipmentCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
        {equipment.category}
      </p>
      <h2 className="mt-2 text-lg font-semibold text-slate-950">
        <Link className="hover:text-emerald-700" href={`/equipment/${equipment.id}`}>
          {equipment.title}
        </Link>
      </h2>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">
        {equipment.description}
      </p>
      <div className="mt-5 flex items-end justify-between gap-4 border-t border-slate-100 pt-4">
        <span className="text-sm text-slate-500">Місцезнаходження: {equipment.location}</span>
        <span className="text-right text-sm font-semibold text-slate-950">
          <span className="sr-only">Ціна за день: </span>
          {formatCurrency(equipment.dailyRate)} <span className="font-normal text-slate-500">за день</span>
        </span>
      </div>
    </article>
  );
}
