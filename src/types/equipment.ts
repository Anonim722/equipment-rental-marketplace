export type Equipment = {
  id: string;
  title: string;
  description: string;
  category: string;
  dailyRate: number;
  location: string;
  imageUrl?: string;
};

export type EquipmentFilters = {
  query?: string;
  category?: string;
  location?: string;
};
