import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-6 py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">Помилка 404</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
        Сторінку не знайдено
      </h1>
      <p className="mt-4 max-w-xl leading-7 text-slate-600">
        Можливо, адресу змінено або сторінку більше не існує.
      </p>
      <Link
        className="mt-7 inline-flex min-h-11 items-center rounded-lg bg-blue-700 px-5 text-sm font-semibold text-white hover:bg-blue-800"
        href="/"
      >
        На головну
      </Link>
    </section>
  );
}
