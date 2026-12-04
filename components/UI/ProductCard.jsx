"use client";
import { Star, Plus } from "lucide-react";
import { kes } from "@/lib/api";
import { useCart } from "@/lib/cart";

const FALLBACK = "/images/products/placeholder.svg";
const pill = (b) => (/fast/i.test(b) ? "bg-red-50 text-brand ring-1 ring-brand/30" : /halal/i.test(b) ? "bg-brand-dark text-white" : "bg-ink text-white");

export default function ProductCard({ product: p }) {
  const { add } = useCart();
  const off = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return (
    <article className="group flex flex-col gap-1.5 rounded-3xl border border-line bg-white p-4 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/15">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-red-50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image || FALLBACK} alt={p.name} loading="lazy"
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK; }}
          className="size-full object-cover transition duration-700 ease-out group-hover:scale-110" />
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition duration-700 group-hover:translate-x-full" />
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {off > 0 && <span className="rounded-full bg-brand px-3 py-1 text-sm font-semibold text-white">-{off}%</span>}
          {p.badges.map((b) => <span key={b} className={`rounded-full px-3 py-1 text-sm font-semibold ${pill(b)}`}>{b}</span>)}
        </div>
        <button onClick={() => add(p)} className="absolute inset-x-3 bottom-3 flex translate-y-16 items-center justify-center gap-2 rounded-xl bg-brand py-3 font-semibold text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Plus className="size-4" /> Add to cart
        </button>
      </div>
      <small className="text-ink/60">{p.category}</small>
      <h3 className="text-lg font-semibold">{p.name}</h3>
      <small className="flex items-center gap-1 text-ink/60"><Star className="size-4 fill-gold text-gold" />{p.rating.toFixed(1)} ({p.reviews}) · {p.unit}</small>
      <div className="mt-auto flex items-end justify-between pt-2">
        <div><b className="text-xl">{kes(p.price)}</b>{p.oldPrice && <s className="block text-sm text-ink/50">{kes(p.oldPrice)}</s>}</div>
        <button onClick={() => add(p)} className="rounded-xl bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-dark">Add</button>
      </div>
    </article>
  );
}
