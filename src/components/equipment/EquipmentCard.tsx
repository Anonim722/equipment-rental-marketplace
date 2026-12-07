import Link from "next/link";

import { formatCurrency } from "@/lib/utils";
import type { Equipment } from "@/types/equipment";
import { Package } from "lucide-react";

type EquipmentCardProps = {
  equipment: Equipment;
};

export function EquipmentCard({ equipment }: EquipmentCardProps) {
  const { isAvailable } = equipment;

  return (
    <article
      className={`flex h-full flex-col rounded-xl border p-5 shadow-sm transition ${isAvailable ? "border-slate-200 bg-white" : "border-slate-200 bg-slate-50 opacity-70"
        }`}
    >
      {equipment.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          alt={equipment.name}
          className="mb-4 aspect-[4/3] w-full rounded-lg bg-slate-100 object-contain"
          loading="lazy"
          src={equipment.imageUrl}
        />
      ) : (
        <div className="mb-4 flex aspect-[4/3] w-full items-center justify-center rounded-lg bg-slate-100 text-slate-400">
          <Package aria-hidden="true" className="size-12" />
        </div>
      )}
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
        {equipment.category}
      </p>
      <h2 className="mt-2 text-lg font-semibold text-slate-950">
        <Link className="hover:text-emerald-700" href={`/equipment/${equipment.id}`}>
          {equipment.name}
        </Link>
      </h2>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">
        {equipment.description}
      </p>
      <div className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
        <span className="text-sm font-semibold text-slate-950">
          <span className="sr-only">Ціна за день: </span>
          {formatCurrency(equipment.pricePerDay)}{" "}
          <span className="font-normal text-slate-500">за день</span>
        </span>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${isAvailable ? "bg-emerald-50 text-emerald-700" : "bg-slate-200 text-slate-600"
            }`}
        >
          {isAvailable ? "Доступно" : "Недоступно"}
        </span>
      </div>
    </article>
  );
}