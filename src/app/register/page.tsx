"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { authService } from "@/services/auth.service";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/hooks/useAuth";
import { getAuthErrorMessage } from "@/lib/auth-errors";
import { registerSchema, type RegisterFormValues } from "@/lib/validation/auth";

export default function RegisterPage() {
  const { register: registerUser } = useAuth();
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);
  const [resent, setResent] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) });

  async function onSubmit({ email, password }: RegisterFormValues) {
    setServerError(null);
    try {
      await registerUser({ email, password }); // confirmPassword на бэк не отправляем
      setRegisteredEmail(email);
    } catch (error) {
      setServerError(getAuthErrorMessage(error));
    }
  }
  if (registeredEmail) {
    return (
      <section className="mx-auto w-full max-w-md px-6 py-12">
        <h1 className="text-3xl font-bold tracking-tight">Акаунт створено</h1>
        <p className="mt-6 text-slate-600">
          Ми надіслали лист для підтвердження на <span className="font-semibold">{registeredEmail}</span>. Перейдіть за посиланням у листі.
        </p>
        <div className="mt-8 space-y-3">
          <Button className="w-full" href="/catalog">До каталогу</Button>
          <button
            className="w-full text-sm font-semibold text-slate-600 hover:text-slate-900 disabled:opacity-60"
            disabled={resent}
            onClick={async () => {
              await authService.resendConfirmationEmail(registeredEmail).catch(() => { });
              setResent(true);
            }}
            type="button"
          >
            {resent ? "Лист надіслано ще раз" : "Не отримали лист? Надіслати ще раз"}
          </button>
        </div>
      </section>
    );
  }
  return (
    <section className="mx-auto w-full max-w-md px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Реєстрація</h1>

      <form className="mt-8 space-y-5" noValidate onSubmit={handleSubmit(onSubmit)}>
        <Input label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <Input label="Пароль" type="password" autoComplete="new-password" error={errors.password?.message} {...register("password")} />
        <Input label="Повторіть пароль" type="password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register("confirmPassword")} />

        {serverError && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{serverError}</p>
        )}

        <Button className="w-full" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Створюємо акаунт…" : "Зареєструватися"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Уже є акаунт?{" "}
        <Link className="font-semibold text-emerald-700 hover:underline" href="/login">Увійти</Link>
      </p>
    </section>
  );
}