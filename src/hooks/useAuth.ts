"use client";

import { useSyncExternalStore } from "react";

import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";
import type { LoginCredentials, RegisterData } from "@/types/auth";

export function useAuth() {
  const user = useAuthStore((s) => s.user);
  const accessToken = useAuthStore((s) => s.accessToken);
  const setSession = useAuthStore((s) => s.setSession);
  const clearSession = useAuthStore((s) => s.clearSession);

  // false до того, как стор прочитал localStorage, чтобы не было hydration mismatch
  const isReady = useSyncExternalStore(
    (cb) => useAuthStore.persist.onFinishHydration(cb),
    () => useAuthStore.persist.hasHydrated(),
    () => false,
  );

  async function login(credentials: LoginCredentials) {
    const tokens = await authService.login(credentials);
    const me = await authService.getMe(tokens.accessToken);
    setSession(me, tokens);
  }

  async function register(data: RegisterData) {
    await authService.register(data);
    await login(data); // бэк после регистрации не логинит сам
  }

  return {
    user,
    isAuthenticated: accessToken !== null,
    isReady,
    login,
    register,
    logout: clearSession,
  };
}