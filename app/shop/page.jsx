import { Suspense } from "react";
import Link from "next/link";
import { getProducts, getCategories } from "@/lib/api";
import ProductCard from "@/components/UI/product-card";

export const metadata = { title: "All Products — Prime Cuts" };

// searchParams is runtime data, so the part that reads it lives inside <Suspense>.
export default function ShopPage({ searchParams }) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <h1 className="font-display text-5xl font-bold tracking-tight">All Products</h1>
      <p className="mb-8 mt-3 text-lg text-ink/60">Browse our full range of farm-fresh meat and seafood.</p>
      <Suspense fallback={<p className="text-ink/60">Loading products…</p>}><ShopContent searchParams={searchParams} /></Suspense>
    </div>
  );
}

async function ShopContent({ searchParams }) {
  const { category, sort } = await searchParams;
  const [all, cats] = await Promise.all([getProducts(), getCategories()]);
  let list = category ? all.filter((p) => p.category === category) : all;
  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
  const q = category ? `category=${encodeURIComponent(category)}&` : "";
  const item = (on) => `flex items-center justify-between rounded-xl px-4 py-3 font-medium ${on ? "bg-brand text-white" : "hover:bg-black/5"}`;
  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      <aside className="h-fit rounded-3xl border border-line bg-white p-4"><b className="mb-3 block px-2 text-lg">Category</b>
        <Link href="/shop" className={item(!category)}>All Products</Link>
        {cats.map((c) => <Link key={c.name} href={`/shop?category=${encodeURIComponent(c.name)}`} className={item(category === c.name)}>{c.name}<small>{c.count}</small></Link>)}</aside>
      <div>
        <p className="mb-5"><b>{list.length}</b> products · Sort: <Link className="text-brand" href={`/shop?${q}sort=low`}>Price ↑</Link> · <Link className="text-brand" href={`/shop?${q}sort=high`}>Price ↓</Link></p>
        {list.length === 0 && <p className="text-ink/60">No products found.</p>}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </div>
    </div>
  );
}
