import Link from "next/link";
import {
  AudioLines,
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  CircleDollarSign,
  Construction,
  Hammer,
  HardHat,
  Leaf,
  Package,
  Search,
  Truck,
  type LucideIcon,
} from "lucide-react";

type Category = {
  name: string;
  slug: string;
  icon: LucideIcon;
};

type FeaturedEquipment = {
  id: string;
  name: string;
  category: string;
  pricePerDay: number;
  location: string;
  icon: LucideIcon;
  imageStyle: string;
};

type Benefit = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const categories: Category[] = [
  { name: "Power Tools", slug: "power-tools", icon: Hammer },
  { name: "Construction Equipment", slug: "construction-equipment", icon: HardHat },
  { name: "Garden Equipment", slug: "garden-equipment", icon: Leaf },
  { name: "Vehicles", slug: "vehicles", icon: Truck },
  { name: "Audio & Video", slug: "audio-video", icon: AudioLines },
  { name: "Other Equipment", slug: "other-equipment", icon: Package },
];

const featuredEquipment: FeaturedEquipment[] = [
  {
    id: "cordless-impact-driver",
    name: "Cordless Impact Driver",
    category: "Power Tools",
    pricePerDay: 18,
    location: "Austin, TX",
    icon: Hammer,
    imageStyle: "from-blue-100 to-slate-100 text-blue-800",
  },
  {
    id: "compact-mini-excavator",
    name: "Compact Mini Excavator",
    category: "Construction Equipment",
    pricePerDay: 185,
    location: "Denver, CO",
    icon: Construction,
    imageStyle: "from-amber-100 to-orange-50 text-amber-800",
  },
  {
    id: "electric-pressure-washer",
    name: "Electric Pressure Washer",
    category: "Garden Equipment",
    pricePerDay: 42,
    location: "Portland, OR",
    icon: Leaf,
    imageStyle: "from-emerald-100 to-teal-50 text-emerald-800",
  },
  {
    id: "portable-pa-system",
    name: "Portable PA System",
    category: "Audio & Video",
    pricePerDay: 65,
    location: "Nashville, TN",
    icon: AudioLines,
    imageStyle: "from-violet-100 to-indigo-50 text-violet-800",
  },
];

const benefits: Benefit[] = [
  {
    title: "Affordable Rental Prices",
    description: "Find practical options for your budget, with clear daily rates up front.",
    icon: CircleDollarSign,
  },
  {
    title: "Verified Equipment Owners",
    description: "Browse listings from owners who are reviewed by our marketplace team.",
    icon: BadgeCheck,
  },
  {
    title: "Easy and Convenient Rental",
    description: "Compare nearby equipment and find the right fit for your next project.",
    icon: CalendarCheck,
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <PopularEquipmentSection />
      <BenefitsSection />
      <CallToActionSection />
    </>
  );
}

function HeroSection() {
  return (
    <section className="overflow-hidden border-b border-slate-200 bg-slate-100">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1.5 text-sm font-medium text-blue-800">
            <Package aria-hidden="true" className="size-4" />
            Equipment for the work ahead
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Rent the right equipment for every job
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Find dependable tools and machinery from local owners, for projects big and small.
          </p>

          <form
            action="/catalog"
            className="mt-8 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:flex-row"
            method="get"
            role="search"
          >
            <label className="flex min-h-12 flex-1 items-center gap-3 px-3">
              <Search aria-hidden="true" className="size-5 shrink-0 text-slate-400" />
              <span className="sr-only">Search equipment</span>
              <input
                className="min-w-0 flex-1 border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-0"
                name="q"
                placeholder="What equipment do you need?"
                type="search"
              />
            </label>
            <button
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
              type="submit"
            >
              <Search aria-hidden="true" className="size-4" />
              Search
            </button>
          </form>

          <Link
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
            href="/catalog"
          >
            Browse Equipment
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <HeroArtwork />
      </div>
    </section>
  );
}

function HeroArtwork() {
  return (
    <div
      aria-label="Illustration of equipment available to rent"
      className="relative mx-auto w-full max-w-xl"
      role="img"
    >
      <div className="rounded-3xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
        <div className="relative flex min-h-72 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 via-slate-100 to-slate-200 sm:min-h-96">
          <div className="absolute left-8 top-8 size-28 rounded-full bg-white/70 sm:size-40" />
          <div className="absolute bottom-0 h-1/3 w-full bg-slate-200/70" />
          <Construction
            aria-hidden="true"
            className="relative z-10 size-36 stroke-[1.2] text-blue-800 sm:size-52"
          />
          <div className="absolute bottom-5 left-5 z-20 rounded-xl border border-white/80 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-sm sm:bottom-7 sm:left-7">
            <p className="text-xs font-medium text-slate-500">Find what you need</p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900">Tools, machines & more</p>
          </div>
          <div className="absolute right-4 top-4 z-20 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm sm:right-6 sm:top-6">
            <span className="size-2 rounded-full bg-emerald-500" />
            Local listings
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-8 max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-blue-700">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 leading-7 text-slate-600">{description}</p>}
    </div>
  );
}

function CategoriesSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        description="Explore popular categories and find the right equipment for your next project."
        eyebrow="Find your fit"
        title="Browse by Category"
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {categories.map((category) => (
          <CategoryCard category={category} key={category.slug} />
        ))}
      </div>
    </section>
  );
}

function CategoryCard({ category }: { category: Category }) {
  const Icon = category.icon;

  return (
    <Link
      className="group flex min-h-36 flex-col items-start justify-between rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-blue-300 hover:bg-blue-50/60 sm:min-h-40 sm:p-5"
      href={`/catalog?category=${encodeURIComponent(category.slug)}`}
    >
      <span className="inline-flex size-11 items-center justify-center rounded-lg bg-slate-100 text-blue-700 transition-colors group-hover:bg-white">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <span className="mt-5 text-sm font-semibold leading-5 text-slate-800 group-hover:text-blue-800">
        {category.name}
      </span>
    </Link>
  );
}

function PopularEquipmentSection() {
  return (
    <section className="border-y border-slate-200 bg-slate-100/70">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            description="A few picks to get your search started."
            eyebrow="Popular right now"
            title="Popular Equipment"
          />
          <Link
            className="mb-8 inline-flex min-h-10 items-center gap-2 self-start text-sm font-semibold text-blue-700 hover:text-blue-900 sm:self-auto"
            href="/catalog"
          >
            View all equipment
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredEquipment.map((equipment) => (
            <FeaturedEquipmentCard equipment={equipment} key={equipment.id} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedEquipmentCard({ equipment }: { equipment: FeaturedEquipment }) {
  const Icon = equipment.icon;

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div
        aria-label={`${equipment.name} illustration`}
        className={`flex h-44 items-center justify-center bg-gradient-to-br ${equipment.imageStyle}`}
        role="img"
      >
        <Icon aria-hidden="true" className="size-20 stroke-[1.25]" />
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
          {equipment.category}
        </p>
        <h3 className="mt-2 min-h-12 text-base font-semibold leading-6 text-slate-950">
          {equipment.name}
        </h3>
        <p className="mt-3 text-sm text-slate-500">{equipment.location}</p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <p className="text-sm font-semibold text-slate-950">
            ${equipment.pricePerDay} <span className="font-normal text-slate-500">/ day</span>
          </p>
          <Link
            className="inline-flex min-h-9 items-center rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800"
            href={`/equipment/${equipment.id}`}
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}

function BenefitsSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="A better way to rent"
        title="Why Choose Us?"
      />
      <div className="grid gap-5 md:grid-cols-3">
        {benefits.map((benefit) => (
          <BenefitCard benefit={benefit} key={benefit.title} />
        ))}
      </div>
    </section>
  );
}

function BenefitCard({ benefit }: { benefit: Benefit }) {
  const Icon = benefit.icon;

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7">
      <span className="inline-flex size-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
        <Icon aria-hidden="true" className="size-6" />
      </span>
      <h3 className="mt-5 text-lg font-semibold text-slate-950">{benefit.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{benefit.description}</p>
    </article>
  );
}

function CallToActionSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-slate-900 px-6 py-10 text-white sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:px-14">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Ready to Find Your Equipment?
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-300">
            Browse local listings and find the tools and equipment your next job needs.
          </p>
        </div>
        <Link
          className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-slate-900 transition-colors hover:bg-blue-50"
          href="/catalog"
        >
          Explore Equipment
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
