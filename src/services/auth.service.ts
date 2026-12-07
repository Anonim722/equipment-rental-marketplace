import { api } from "@/services/api";
import type { AuthUser, LoginCredentials, RegisterData, TokenResponse } from "@/types/auth";

export const authService = {
  async register(input: RegisterData): Promise<void> {
    await api.post("/auth/register", input);
  },

  async login(credentials: LoginCredentials): Promise<TokenResponse> {
    const { data } = await api.post<TokenResponse>("/auth/login", credentials, {
      params: { useCookies: false, useSessionCookies: false },
    });
    return data;
  },

  async getMe(accessToken: string): Promise<AuthUser> {
    const { data } = await api.get<AuthUser>("/auth/manage/info", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return data;
  },
    async forgotPassword(email: string): Promise<void> {
    await api.post("/auth/forgotPassword", { email });
  },

  async resetPassword(input: { email: string; resetCode: string; newPassword: string }): Promise<void> {
    await api.post("/auth/resetPassword", input);
  },

  async resendConfirmationEmail(email: string): Promise<void> {
    await api.post("/auth/resendConfirmationEmail", { email });
  },
};