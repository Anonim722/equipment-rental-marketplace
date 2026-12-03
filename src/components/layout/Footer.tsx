import Link from "next/link";
import { Suspense } from "react";
import { io } from "next/cache";

const footerLinks = [
  {
    title: "Навігація",
    links: [
      { href: "/", label: "Головна" },
      { href: "/catalog", label: "Каталог" },
    ],
  },
  {
    title: "Обліковий запис",
    links: [
      { href: "/login", label: "Увійти" },
      { href: "/register", label: "Зареєструватися" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto_auto] md:gap-16 lg:px-8">
        <div className="max-w-sm">
          <Link className="text-lg font-bold tracking-tight text-slate-950" href="/">
            Оренда обладнання
          </Link>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Знаходьте потрібне обладнання або здавайте в оренду власні інструменти й техніку.
          </p>
        </div>

        {footerLinks.map((group) => (
          <nav aria-label={group.title} key={group.title}>
            <h2 className="text-sm font-semibold text-slate-950">{group.title}</h2>
            <ul className="mt-3 space-y-2">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    className="text-sm text-slate-600 hover:text-blue-700"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-4 text-sm text-slate-500 sm:px-6 lg:px-8">
          © <Suspense fallback="2026"><CurrentYear /></Suspense> Оренда обладнання
        </div>
      </div>
    </footer>
  );
}

async function CurrentYear() {
  await io();
  return new Date().getFullYear();
}
