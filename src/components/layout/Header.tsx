import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <Link href="/" className="text-lg font-bold tracking-tight text-slate-950">
          Прокат
        </Link>
        <nav aria-label="Основная навигация" className="flex items-center gap-5 text-sm font-medium">
          <Link className="text-slate-600 hover:text-emerald-700" href="/catalog">Каталог</Link>
          <Link className="text-slate-600 hover:text-emerald-700" href="/login">Войти</Link>
        </nav>
      </div>
    </header>
  );
}
