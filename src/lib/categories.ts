export type CatalogCategory = {
  slug: string;
  label: string;
  /** Названия категорий в базе бэкенда. Пустой массив = «всё остальное». */
  apiCategories: string[];
};

export const catalogCategories: CatalogCategory[] = [
  { slug: "power-tools", label: "Електроінструменти", apiCategories: ["Power Tools"] },
  { slug: "construction-equipment", label: "Будівельне обладнання", apiCategories: ["Construction"] },
  { slug: "garden-equipment", label: "Садове обладнання", apiCategories: ["Garden"] },
  { slug: "vehicles", label: "Транспорт", apiCategories: ["Transport"] },
  { slug: "audio-video", label: "Аудіо та відео", apiCategories: ["Audio & Video", "Photography", "Drones"] },
  { slug: "other-equipment", label: "Інше обладнання", apiCategories: [] },
];

const knownApiCategories = new Set(catalogCategories.flatMap((c) => c.apiCategories));

export function getCategoryBySlug(slug: string | undefined) {
  return catalogCategories.find((c) => c.slug === slug);
}

export function matchesCategory(category: CatalogCategory, apiCategory: string) {
  if (category.apiCategories.length === 0) {
    return !knownApiCategories.has(apiCategory); // «Інше» = всё, что не попало в другие
  }
  return category.apiCategories.includes(apiCategory);
}