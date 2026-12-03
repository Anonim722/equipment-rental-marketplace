import Link from "next/link";
import { Suspense } from "react";
import { io } from "next/cache";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/catalog", label: "Catalog" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/login", label: "Log in" },
      { href: "/register", label: "Sign up" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto_auto] md:gap-16 lg:px-8">
        <div className="max-w-sm">
          <Link className="text-lg font-bold tracking-tight text-slate-950" href="/">
            Equipment Rental
          </Link>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Find the equipment you need or rent out tools and machinery you own.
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
          © <Suspense fallback="2026"><CurrentYear /></Suspense> Equipment Rental
        </div>
      </div>
    </footer>
  );
}

async function CurrentYear() {
  await io();
  return new Date().getFullYear();
}
