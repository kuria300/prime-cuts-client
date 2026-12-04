import { Suspense } from "react";
import { getCategories } from "@/lib/api";
import CategoryTile from "@/components/UI/CategoryTile";

export const metadata = { title: "Categories — Prime Cuts" };

export default function CategoriesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      <h1 className="font-display text-5xl font-bold tracking-tight">Shop by category</h1>
      <p className="mb-8 mt-3 text-lg text-ink/60">Pick a category and we will deliver it fresh to your kitchen.</p>
      <Suspense fallback={<p className="text-ink/60">Loading categories…</p>}><List /></Suspense>
    </div>
  );
}

async function List() {
  const cats = await getCategories();
  if (cats.length === 0) return <p className="text-ink/60">No categories yet.</p>;
  return <div className="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-4">{cats.map((c) => <CategoryTile key={c.name} c={c} />)}</div>;
}
