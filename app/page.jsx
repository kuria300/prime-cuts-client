import { Suspense } from "react";
import Link from "next/link";
import { Truck, ShieldCheck, Leaf, Clock, Star, ArrowRight, Phone } from "lucide-react";
import { getProducts, getCategories } from "@/lib/api";
import { AnnouncementBanner } from "@/components/UI/AnnouncementBanner";

import CategoryTile from "@/components/UI/CategoryTile";
import Featured from "@/components/UI/Featured";

const PERKS = [
  [Truck, "Free CBD delivery", "On orders above KES 3,000 within Nairobi CBD."],
  [ShieldCheck, "Halal certified", "Sourced from inspected, certified-halal suppliers."],
  [Leaf, "Farm-fresh daily", "Cut and packed the same day it is delivered."],
  [Clock, "Same-day delivery", "Order before 2 PM and get it within hours."],
];
const WHY = [
  ["Sourced fresh every morning", "Our butchers select and cut from trusted local farms each day — nothing sits in storage."],
  ["Daily farm-to-door delivery", "Chilled, packed and dispatched within hours."],
  ["Healthy, clean and traceable", "No fillers, no preservatives. Every cut is inspectable and traceable."],
];
const FAQ = [
  ["Where do you deliver and how much does it cost?", "We deliver across Nairobi and surrounding areas. CBD delivery is FREE on orders above KES 3,000. Elsewhere it is a flat KES 250 within 10 km and KES 400 beyond, calculated at checkout."],
  ["How fresh is the meat and is it certified halal?", "Everything is cut the same day from inspected, certified-halal suppliers."],
  ["How do I place an order and how fast is delivery?", "Add items to your cart and check out with M-Pesa or card. Order before 2 PM for same-day delivery."],
  ["What are your operating hours?", "Mon–Fri 9:00–20:00 and Sat 11:00–15:00."],
  ["Can I request custom cuts, cleaning or deboning?", "Yes. Add a note at checkout or call us and we will prepare it your way."],
];
const bg = (url, shade) => ({ backgroundImage: `linear-gradient(90deg, rgba(0,0,0,${shade}), rgba(0,0,0,.25)), url(${url})` });

export default function Home() {
  return (
    <main>
      <AnnouncementBanner />
      <section className="-mt-24 flex min-h-[760px] items-center bg-brand-dark bg-cover bg-center text-white" style={bg("/images/hero.svg", 0.55)}>
        <div className="mx-auto w-full max-w-7xl px-6 pt-24">
          <small className="font-semibold tracking-[.2em]">FRESH HALAL MEAT · NAIROBI</small>
          <h1 className="my-5 max-w-4xl font-display text-6xl font-bold leading-[1.02] tracking-tight md:text-8xl">Fresh halal meat, delivered to your door.</h1>
          <p className="max-w-xl text-xl leading-relaxed">Farm-fresh chicken, beef, mutton, fish and seafood — cut to order and delivered chilled the same day.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="rounded-full bg-brand px-8 py-4 font-semibold hover:bg-brand-dark">Order Now</Link>
            <Link href="/categories" className="flex items-center gap-2 rounded-full border border-white/30 bg-black/45 px-8 py-4 font-semibold">Browse Categories <ArrowRight className="size-5" /></Link>
          </div>
        </div>
      </section>
      <div className="flex flex-wrap gap-12 bg-brand px-6 py-5 text-white">
        <span className="flex items-center gap-2"><Star className="size-5 fill-gold text-gold" />4.9/5 customer rating</span>
        <span>Same-day delivery</span><span>100% halal certified</span><span>Cut fresh daily</span>
      </div>
      <div className="mx-auto max-w-7xl px-6">
        <div className="my-12 grid gap-6 rounded-3xl border border-line p-7 sm:grid-cols-2 lg:grid-cols-4">
          {PERKS.map(([Icon, t, d]) => (
            <div key={t} className="flex gap-4"><div className="grid size-13 shrink-0 place-items-center rounded-2xl bg-red-100 text-brand"><Icon /></div>
              <div><b>{t}</b><p className="mt-1.5 text-ink/60">{d}</p></div></div>
          ))}
        </div>
        <Suspense fallback={<div className="h-[600px]" />}><Catalog /></Suspense>
        <section className="grid items-center gap-14 py-14 lg:grid-cols-2">
          <div className="group overflow-hidden rounded-3xl" style={{ aspectRatio: "4 / 5" }}><div className="size-full bg-red-50 bg-cover bg-center transition duration-700 group-hover:scale-105" role="img" aria-label="Butcher cutting a ribeye steak" style={{ backgroundImage: "url(/images/why.svg)" }} /></div>
          <div><h2 className="font-display text-5xl font-bold tracking-tight">We strive to provide you with the highest quality, healthy products</h2>
            <p className="my-5 text-lg text-ink/60">From the farm to your fork, every step is designed around freshness, hygiene and flavour.</p>
            {WHY.map(([t, d]) => <p key={t} className="mb-4"><b>{t}</b><br /><span className="text-ink/60">{d}</span></p>)}</div>
        </section>
        <section className="grid gap-14 py-14 lg:grid-cols-[1fr_1.6fr]">
          <div><h2 className="font-display text-5xl font-bold tracking-tight">Frequently asked questions</h2>
            <p className="my-5 text-lg text-ink/60">Still curious? Our team is a call away.</p>
            <a href="tel:+254700123456" className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 font-semibold text-white"><Phone className="size-5" />Call +254 700 123 456</a></div>
          <div>{FAQ.map(([q, a], i) => (
            <details key={q} open={i === 0} className="mb-3.5 rounded-2xl border border-line bg-white px-6 py-5">
              <summary className="cursor-pointer text-lg font-semibold">{q}</summary><p className="mt-3 leading-relaxed text-ink/60">{a}</p></details>))}</div>
        </section>
        <section className="rounded-[28px] bg-brand-dark bg-cover bg-center px-8 py-20 text-white md:px-14" style={bg("/images/cta.svg", 0.55)}>
          <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand">Order before 2:00 PM for same-day delivery</span>
          <h2 className="mt-6 max-w-3xl font-display text-5xl font-bold tracking-tight">Get fresh halal meat delivered to your door today</h2>
          <p className="my-5 max-w-xl text-lg">Pay with M-Pesa or card. Free delivery within Nairobi CBD on orders above KES 3,000.</p>
          <div className="flex flex-wrap gap-3"><Link href="/shop" className="rounded-full bg-brand px-8 py-4 font-semibold">Shop Fresh Meat</Link>
            <a href="tel:+254700123456" className="rounded-full border border-white/30 bg-black/45 px-8 py-4 font-semibold">Order by phone</a></div>
        </section>
      </div>
    </main>
  );
}

// Data-fetching section, streamed inside <Suspense> as required by cacheComponents.
async function Catalog() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  return (
    <>
      <section className="py-14"><h2 className="font-display text-5xl font-bold tracking-tight">What are you cooking today?</h2>
        <p className="mb-8 mt-3 text-lg text-ink/60">From farm-fresh chicken to premium seafood — pick a category and we will deliver it fresh to your kitchen.</p>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-4">
          {categories.map((c) => <CategoryTile key={c.name} c={c} />)}</div></section>
      <section className="py-14"><h2 className="font-display text-5xl font-bold tracking-tight">Fresh picks, loved by Nairobi</h2>
        <p className="mb-8 mt-3 text-lg text-ink/60">The cuts our customers keep coming back for — always fresh, always halal.</p>
        <Featured products={products} /></section>
    </>
  );
}
