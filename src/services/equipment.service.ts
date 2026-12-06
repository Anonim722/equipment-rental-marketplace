import { api } from "@/services/api";
import type { Equipment, EquipmentFilters } from "@/types/equipment";
import axios from "axios";

export const equipmentService = {
  async list(filters: EquipmentFilters = {}): Promise<Equipment[]> {
    const { data } = await api.get<Equipment[]>("/equipment", { params: filters });
    return data;
  },
  async getById(id: string): Promise<Equipment | null> {
    try {
      const { data } = await api.get<Equipment>(`/equipment/${encodeURIComponent(id)}`);
      return data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  },
};
