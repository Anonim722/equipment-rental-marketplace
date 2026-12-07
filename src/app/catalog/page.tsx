import { Suspense } from "react";
import { EquipmentList } from "@/components/equipment/EquipmentList";
import { Loader } from "@/components/ui/Loader";
import { equipmentService } from "@/services/equipment.service";

async function CatalogItems() {
  const items = await equipmentService.list();
  const availableItems = items.filter((item) => item.isAvailable);
  return <EquipmentList items={availableItems} />;
}

export default function CatalogPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-10">
      <h1 className="text-3xl font-bold tracking-tight">Каталог обладнання</h1>
      <div className="mt-8">
        <Suspense fallback={<Loader label="Завантажуємо каталог" />}>
          <CatalogItems />
        </Suspense>
      </div>
    </section>
  );
}

