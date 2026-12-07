export type Equipment = {
  id: number;
  name: string;
  description: string;
  category: string;
  pricePerDay: number;
  imageUrl: string | null;
  isAvailable: boolean;
};
export type EquipmentFilters = {
  query?: string;
  category?: string;
  location?: string;
  onlyAvailable?: boolean;
};