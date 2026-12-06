"use client";

import Link from "next/link";
import { Menu, Package, X, LogOut } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";



const navigationLinks = [
  { href: "/", label: "Головна" },
  { href: "/catalog", label: "Каталог" },
] as const;

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, isAuthenticated, isReady, logout } = useAuth();

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="relative z-10 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-slate-950"
          href="/"
          onClick={closeMenu}
        >
          <Package aria-hidden="true" className="size-6 text-blue-700" />
          <span>Оренда обладнання</span>
        </Link>

        <nav aria-label="Основна навігація" className="hidden items-center gap-8 md:flex">
          {navigationLinks.map((link) => (
            <Link
              className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-700"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
          <div className="flex min-w-48 items-center justify-end gap-3">
            {!isReady ? null : isAuthenticated ? (
              <>
                <span className="text-sm text-slate-600">{user?.email}</span>
                <button
                  className="inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                  onClick={logout}
                  type="button"
                >
                  <LogOut aria-hidden="true" className="size-4" /> Вийти
                </button>
              </>
            ) : (
              <>
                <Link
                  className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                  href="/login"
                >
                  Увійти
                </Link>
                <Link
                  className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                  href="/register"
                >
                  Зареєструватися
                </Link>
              </>
            )}
          </div>
        </nav>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? "Закрити меню" : "Відкрити меню"}
          className="inline-flex size-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 md:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          {isMenuOpen ? (
            <X aria-hidden="true" className="size-5" />
          ) : (
            <Menu aria-hidden="true" className="size-5" />
          )}
        </button>
      </div>

      {isMenuOpen && (
        <nav
          aria-label="Мобільна навігація"
          className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
          id="mobile-navigation"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1 sm:px-2">
            {navigationLinks.map((link) => (
              <Link
                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-700"
                href={link.href}
                key={link.href}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-2 border-t border-slate-100 pt-4">
              {!isReady ? null : isAuthenticated ? (
                <div className="flex items-center justify-between gap-3">
                  <span className="truncate text-sm text-slate-600">{user?.email}</span>
                  <button
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    onClick={() => {
                      logout();
                      closeMenu();
                    }}
                    type="button"
                  >
                    <LogOut aria-hidden="true" className="size-4" /> Вийти
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    className="rounded-lg border border-slate-200 px-4 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    href="/login"
                    onClick={closeMenu}
                  >
                    Увійти
                  </Link>
                  <Link
                    className="rounded-lg bg-blue-700 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-blue-800"
                    href="/register"
                    onClick={closeMenu}
                  >
                    Зареєструватися
                  </Link>
                </div>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
