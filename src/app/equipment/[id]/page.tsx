import Link from "next/link";
import { Suspense } from "react";
import { Loader } from "@/components/ui/Loader";
import { formatCurrency } from "@/lib/utils";
import { equipmentService } from "@/services/equipment.service";

async function EquipmentDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const equipment = await equipmentService.getById(id);

  if (equipment === null) {
    return (
      <div>
        <p className="text-slate-600">Обладнання не знайдено.</p>
        <Link className="mt-4 inline-block text-emerald-700 hover:underline" href="/catalog">
          Повернутися до каталогу
        </Link>
      </div>
    );
  }

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
        {equipment.category}
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">{equipment.name}</h1>
      <p className="mt-4 leading-7 text-slate-600">{equipment.description}</p>
      <p className="mt-6 text-lg font-semibold">
        {formatCurrency(equipment.pricePerDay)} <span className="font-normal text-slate-500">за день</span>
      </p>
    </div>
  );
}

export default function EquipmentPage({ params }: PageProps<"/equipment/[id]">) {
  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-10">
      <Suspense fallback={<Loader label="Завантажуємо обладнання" />}>
        <EquipmentDetails params={params} />
      </Suspense>
    </section>
  );
}
