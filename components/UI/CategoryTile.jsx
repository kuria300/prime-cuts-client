"use client";
import Link from "next/link";

const FALLBACK = "/images/categories/placeholder.svg";

export default function CategoryTile({ c }) {
  return (
    <Link href={`/shop?category=${encodeURIComponent(c.name)}`} className="group relative flex h-96 flex-col justify-end overflow-hidden rounded-3xl bg-red-50 p-5 text-white transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand/20">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={c.image || FALLBACK} alt={c.name} loading="lazy"
        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = FALLBACK; }}
        className="absolute inset-0 size-full object-cover transition duration-700 ease-out group-hover:scale-110" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition group-hover:from-brand-dark/80" />
      <b className="relative font-display text-2xl">{c.name}</b>
      <small className="relative">{c.count} items</small>
    </Link>
  );
}
