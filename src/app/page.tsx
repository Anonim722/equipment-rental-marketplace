import { Button } from "@/components/ui/Button";

export default function HomePage() {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-20 sm:px-10">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
        Аренда оборудования
      </p>
      <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">
        Нужное оборудование — рядом и на нужный срок
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
        Находите технику для работы и проектов или предлагайте свою в аренду.
      </p>
      <div className="mt-9">
        <Button href="/catalog">Перейти в каталог</Button>
      </div>
    </section>
  );
}
