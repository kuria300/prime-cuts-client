"use client";
import Link from "next/link";
import { X, Minus, Plus, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart";
import { kes } from "@/lib/api";

const FREE_AT = 3000;

export default function CartDrawer() {
  const { open, setOpen, lines, setQty, subtotal, count } = useCart();
  if (!open) return null;
  const pct = Math.min(100, (subtotal / FREE_AT) * 100);
  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/45" onClick={() => setOpen(false)} />
      <aside role="dialog" aria-label="Your cart" className="fixed right-0 top-0 z-[60] flex h-full w-full max-w-lg flex-col bg-white">
        <header className="flex items-center justify-between border-b border-line p-6 font-display text-xl font-semibold">
          <span>Your Cart ({count})</span>
          <button aria-label="Close cart" onClick={() => setOpen(false)}><X /></button>
        </header>
        <div className="mx-6 mt-4 rounded-xl bg-red-50 p-3.5 font-medium text-brand">
          {pct >= 100 ? "You have unlocked FREE CBD delivery!" : `Add ${kes(FREE_AT - subtotal)} more for free CBD delivery`}
          <div className="mt-2.5 h-1.5 rounded-full bg-red-100"><div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} /></div>
        </div>
        <div className="flex-1 overflow-auto px-6 py-4">
          {lines.length === 0 && <p className="py-8 text-ink/60">Your cart is empty. Pick something fresh.</p>}
          {lines.map(({ product: p, qty }) => (
            <div key={p.id} className="flex gap-4 border-b border-line py-4">
              <div className="size-24 shrink-0 rounded-xl bg-[#eee] bg-cover bg-center" style={{ backgroundImage: p.image ? `url(${p.image})` : undefined }} />
              <div className="flex-1"><b>{p.name}</b><p className="text-sm text-ink/60">per {p.unit}</p>
                <span className="mt-2 inline-flex items-center gap-4 rounded-full border border-line px-3.5 py-1.5">
                  <button aria-label="Decrease" onClick={() => setQty(p.id, qty - 1)}><Minus className="size-4" /></button>{qty} {p.unit}
                  <button aria-label="Increase" onClick={() => setQty(p.id, qty + 1)}><Plus className="size-4" /></button></span></div>
              <b>{kes(p.price * qty)}</b>
            </div>
          ))}
        </div>
        <div className="border-t border-line p-6">
          <div className="mb-2 flex justify-between font-display text-2xl font-bold"><span>Subtotal</span><span>{kes(subtotal)}</span></div>
          <p className="mb-4 text-sm text-ink/60">Delivery and any weight adjustments are confirmed at checkout.</p>
          <Link href="/checkout" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 rounded-full bg-brand py-4 font-semibold text-white hover:bg-brand-dark">Proceed to Checkout <ArrowRight className="size-5" /></Link>
        </div>
      </aside>
    </>
  );
}
