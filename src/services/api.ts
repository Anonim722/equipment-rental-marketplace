import axios from "axios";

import { useAuthStore } from "@/store/auth.store";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  // На сервере (каталог рендерится там) localStorage нет
  if (typeof window !== "undefined") {
    const token = useAuthStore.getState().accessToken;
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Токен протух (живёт 1 час), поэтому разлогиниваем
    if (
      typeof window !== "undefined" &&
      axios.isAxiosError(error) &&
      error.response?.status === 401 &&
      useAuthStore.getState().accessToken
    ) {
      useAuthStore.getState().clearSession();
    }
    return Promise.reject(error);
  },
);