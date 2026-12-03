import { Suspense } from "react";
import { io } from "next/cache";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-5 text-sm text-slate-500 sm:px-10">
        © <Suspense fallback="2026"><CurrentYear /></Suspense> Прокат
      </div>
    </footer>
  );
}

async function CurrentYear() {
  await io();
  return new Date().getFullYear();
}
