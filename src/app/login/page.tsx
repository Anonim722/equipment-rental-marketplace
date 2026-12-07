"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/hooks/useAuth";
import { getAuthErrorMessage } from "@/lib/auth-errors";
import { loginSchema, type LoginFormValues } from "@/lib/validation/auth";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(values: LoginFormValues) {
    setServerError(null);
    try {
      await login(values);
      router.push("/catalog");
    } catch (error) {
      setServerError(getAuthErrorMessage(error));
    }
  }

  return (
    <section className="mx-auto w-full max-w-md px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Вхід</h1>

      <form className="mt-8 space-y-5" noValidate onSubmit={handleSubmit(onSubmit)}>
        <Input label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <Input label="Пароль" type="password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />

        <div className="text-right">
          <Link className="text-sm font-semibold text-emerald-700 hover:underline" href="/forgot-password">
            Забули пароль?
          </Link>
        </div>

        {serverError && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{serverError}</p>
        )}

        <Button className="w-full" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Входимо…" : "Увійти"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Немає акаунта?{" "}
        <Link className="font-semibold text-emerald-700 hover:underline" href="/register">Зареєструватися</Link>
      </p>
    </section>
  );
}