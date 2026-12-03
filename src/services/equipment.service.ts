import { api } from "@/services/api";
import type { Equipment, EquipmentFilters } from "@/types/equipment";

export const equipmentService = {
  async list(filters: EquipmentFilters = {}): Promise<Equipment[]> {
    const { data } = await api.get<Equipment[]>("/equipment", { params: filters });
    return data;
  },

  async getById(id: string): Promise<Equipment> {
    const { data } = await api.get<Equipment>(`/equipment/${encodeURIComponent(id)}`);
    return data;
  },
};
