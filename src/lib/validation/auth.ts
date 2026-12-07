import { z } from "zod";

const passwordSchema = z
  .string()
  .min(6, "Мінімум 6 символів")
  .regex(/\d/, "Потрібна цифра")
  .regex(/[a-z]/, "Потрібна мала літера")
  .regex(/[A-Z]/, "Потрібна велика літера")
  .regex(/[^a-zA-Z0-9]/, "Потрібен спецсимвол");

export const loginSchema = z.object({
  email: z.email("Некоректний email"),
  password: z.string().min(1, "Введіть пароль"),
});

export const registerSchema = z
  .object({
    email: z.email("Некоректний email"),
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Паролі не збігаються",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  email: z.email("Некоректний email"),
});

export const resetPasswordSchema = z
  .object({
    resetCode: z.string().trim().min(1, "Введіть код із листа"),
    newPassword: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: "Паролі не збігаються",
    path: ["confirmPassword"],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;