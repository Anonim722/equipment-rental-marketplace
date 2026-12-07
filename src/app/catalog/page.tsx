import Link from "next/link";
import { Search } from "lucide-react";
import { Suspense } from "react";

import { EquipmentList } from "@/components/equipment/EquipmentList";
import { Loader } from "@/components/ui/Loader";
import { catalogCategories, getCategoryBySlug, matchesCategory } from "@/lib/categories";
import { equipmentService } from "@/services/equipment.service";
import type { Equipment } from "@/types/equipment";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function catalogHref({ q, category, all }: { q?: string; category?: string; all?: boolean }) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (category) params.set("category", category);
  if (all) params.set("available", "all");
  const query = params.toString();
  return query ? `/catalog?${query}` : "/catalog";
}

async function CatalogItems({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const query = firstValue(params.q)?.trim() ?? "";
  const category = getCategoryBySlug(firstValue(params.category));
  const showAll = firstValue(params.available) === "all";

  let items: Equipment[];
  try {
     items = await equipmentService.list({ onlyAvailable: !showAll });
  } catch {
    return (
      <p className="rounded-xl border border-dashed border-red-300 bg-red-50 px-6 py-10 text-center text-red-700">
        Не вдалося завантажити каталог. Спробуйте пізніше.
      </p>
    );
  }

  const normalizedQuery = query.toLowerCase();
  const visibleItems = items.filter((item) => {
    if (category && !matchesCategory(category, item.category)) return false;
    if (!normalizedQuery) return true;
    return `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(normalizedQuery);
  });

  const isFiltered = query !== "" || category !== undefined;

  return (
    <>
      <form action="/catalog" className="mb-5 flex flex-col gap-3 sm:flex-row" method="get" role="search">
        {category && <input name="category" type="hidden" value={category.slug} />}
        {showAll && <input name="available" type="hidden" value="all" />}
        <label className="flex min-h-11 flex-1 items-center gap-3 rounded-lg border border-slate-300 bg-white px-3 focus-within:border-blue-700 focus-within:ring-2 focus-within:ring-blue-700/15">
          <Search aria-hidden="true" className="size-4 shrink-0 text-slate-400" />
          <span className="sr-only">Пошук обладнання</span>
          <input
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-950 outline-none placeholder:text-slate-400"
            defaultValue={query}
            name="q"
            placeholder="Назва або опис обладнання"
            type="search"
          />
        </label>
        <button
          className="min-h-11 rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
          type="submit"
        >
          Знайти
        </button>
      </form>

      <nav aria-label="Категорії" className="mb-6 flex flex-wrap gap-2">
        <CategoryChip active={!category} href={catalogHref({ q: query, all: showAll })} label="Усі" />
        {catalogCategories.map((c) => (
          <CategoryChip
            active={category?.slug === c.slug}
            href={catalogHref({ q: query, category: c.slug, all: showAll })}
            key={c.slug}
            label={c.label}
          />
        ))}
      </nav>

      <Link
        aria-checked={showAll}
        className="mb-6 inline-flex items-center gap-3 text-sm font-medium text-slate-700"
        href={catalogHref({ q: query, category: category?.slug, all: !showAll })}
        role="switch"
      >
        <span className={`relative h-6 w-11 rounded-full transition-colors ${showAll ? "bg-blue-700" : "bg-slate-300"}`}>
          <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-all ${showAll ? "left-[22px]" : "left-0.5"}`} />
        </span>
        Показати недоступні
      </Link>

      {isFiltered && (
        <p className="mb-4 text-sm text-slate-600">
          Знайдено: {visibleItems.length}.{" "}
          <Link className="font-semibold text-blue-700 hover:underline" href="/catalog">
            Скинути фільтри
          </Link>
        </p>
      )}

      <EquipmentList
        emptyText={isFiltered ? "За вашим запитом нічого не знайдено" : undefined}
        items={visibleItems}
      />
    </>
  );
}

function CategoryChip({ active, href, label }: { active: boolean; href: string; label: string }) {
  return (
    <Link
      aria-current={active ? "page" : undefined}
      className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
        active
          ? "border-blue-700 bg-blue-700 text-white"
          : "border-slate-300 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-800"
      }`}
      href={href}
    >
      {label}
    </Link>
  );
}

export default function CatalogPage({ searchParams }: PageProps<"/catalog">) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-12 sm:px-10">
      <h1 className="text-3xl font-bold tracking-tight">Каталог обладнання</h1>
      <div className="mt-8">
        <Suspense fallback={<Loader label="Завантажуємо каталог" />}>
          <CatalogItems searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
