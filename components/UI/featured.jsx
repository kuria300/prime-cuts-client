"use client";
import { useState } from "react";
import ProductCard from "@/components/UI/product-card";

const TABS = ["Best Sellers", "New Arrivals", "Hot Items"];

export default function Featured({ products }) {
  const [tab, setTab] = useState(TABS[0]);
  const list = products.filter((p) =>
    tab === "Best Sellers" ? p.badges.includes("Best Seller")
    : tab === "Hot Items" ? p.badges.some((b) => /fast/i.test(b)) || !!p.oldPrice
    : true).slice(0, 8);
  return (
    <>
      <div className="mb-6 inline-flex rounded-full border border-line bg-white p-1">
        {TABS.map((t) => <button key={t} onClick={() => setTab(t)} className={`rounded-full px-6 py-3 font-semibold ${t === tab ? "bg-brand text-white" : "text-ink/60"}`}>{t}</button>)}
      </div>
      {list.length === 0 && <p className="text-ink/60">No products yet.</p>}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </>
  );
}
