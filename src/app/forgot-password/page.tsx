"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { getAuthErrorMessage } from "@/lib/auth-errors";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  type ForgotPasswordValues,
  type ResetPasswordValues,
} from "@/lib/validation/auth";
import { authService } from "@/services/auth.service";

type Step = "email" | "reset" | "done";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");

  return (
    <section className="mx-auto w-full max-w-md px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Відновлення пароля</h1>

      {step === "email" && (
        <EmailStep
          onSent={(sentTo) => {
            setEmail(sentTo);
            setStep("reset");
          }}
        />
      )}

      {step === "reset" && (
        <ResetStep email={email} onBack={() => setStep("email")} onDone={() => setStep("done")} />
      )}

      {step === "done" && (
        <div className="mt-8 space-y-5">
          <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800" role="status">
            Пароль змінено. Тепер можна увійти з новим паролем.
          </p>
          <Button className="w-full" href="/login">Увійти</Button>
        </div>
      )}

      <p className="mt-6 text-center text-sm text-slate-600">
        Згадали пароль?{" "}
        <Link className="font-semibold text-emerald-700 hover:underline" href="/login">Увійти</Link>
      </p>
    </section>
  );
}

function EmailStep({ onSent }: { onSent: (email: string) => void }) {
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({ resolver: zodResolver(forgotPasswordSchema) });

  async function onSubmit({ email }: ForgotPasswordValues) {
    setServerError(null);
    try {
      await authService.forgotPassword(email);
      onSent(email);
    } catch (error) {
      setServerError(getAuthErrorMessage(error));
    }
  }

  return (
    <form className="mt-8 space-y-5" noValidate onSubmit={handleSubmit(onSubmit)}>
      <p className="text-sm text-slate-600">Введіть email — ми надішлемо код для зміни пароля.</p>
      <Input label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      {serverError && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{serverError}</p>
      )}
      <Button className="w-full" disabled={isSubmitting} type="submit">
        {isSubmitting ? "Надсилаємо…" : "Надіслати код"}
      </Button>
    </form>
  );
}

function ResetStep({ email, onBack, onDone }: { email: string; onBack: () => void; onDone: () => void }) {
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordValues>({ resolver: zodResolver(resetPasswordSchema) });

  async function onSubmit({ resetCode, newPassword }: ResetPasswordValues) {
    setServerError(null);
    try {
      await authService.resetPassword({ email, resetCode, newPassword });
      onDone();
    } catch (error) {
      setServerError(getAuthErrorMessage(error));
    }
  }

  return (
    <form className="mt-8 space-y-5" noValidate onSubmit={handleSubmit(onSubmit)}>
      <p className="text-sm text-slate-600">
        Якщо акаунт <span className="font-semibold">{email}</span> існує, ми надіслали на нього код. Вставте його нижче.
      </p>
      <Input label="Код із листа" autoComplete="one-time-code" error={errors.resetCode?.message} {...register("resetCode")} />
      <Input label="Новий пароль" type="password" autoComplete="new-password" error={errors.newPassword?.message} {...register("newPassword")} />
      <Input label="Повторіть пароль" type="password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register("confirmPassword")} />
      {serverError && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{serverError}</p>
      )}
      <Button className="w-full" disabled={isSubmitting} type="submit">
        {isSubmitting ? "Зберігаємо…" : "Змінити пароль"}
      </Button>
      <button className="w-full text-sm font-semibold text-slate-600 hover:text-slate-900" onClick={onBack} type="button">
        Надіслати код ще раз
      </button>
    </form>
  );
}