"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ShoppingCart, Headset } from "lucide-react";
import { useCart } from "@/lib/cart";
import { AnnouncementBanner } from "@/components/UI/AnnouncementBanner";

const LINKS = [["/shop", "Shop"], ["/categories", "Categories"], ["/track", "Track Order"], ["/contact", "Contact"]];

export default function Header() {
  const { count, setOpen } = useCart();
  const path = usePathname();
  return (
    <>
      <AnnouncementBanner />
      <nav className="sticky top-3 z-30 mx-6 mt-3 flex items-center gap-6 rounded-3xl border border-line bg-white/90 px-6 py-3 shadow-sm backdrop-blur xl:mx-auto xl:max-w-7xl">
        <Link href="/" className="flex items-center gap-2.5 font-display text-2xl font-bold">
          <Image src="/images/logo.svg" alt="Prime Cuts logo" width={36} height={36} unoptimized />Prime Cuts
        </Link>
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} className={`hidden font-medium md:block ${path.startsWith(href) ? "text-brand" : "text-ink/60 hover:text-brand"}`}>{label}</Link>
        ))}
        <span className="flex-1" />
        <button aria-label="Open cart" onClick={() => setOpen(true)} className="relative grid size-11 place-items-center rounded-full bg-red-50 text-brand hover:bg-red-100">
          <ShoppingCart className="size-5" />
          {count > 0 && <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-brand text-xs text-white">{count}</span>}
        </button>
        <Link href="/shop" className="rounded-full bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">Shop Now</Link>
      </nav>
      <button className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-2xl bg-brand px-6 py-4 font-semibold text-white shadow-lg shadow-brand/30 hover:bg-brand-dark">
        <Headset className="size-5" /> Talk with Us
      </button>
    </>
  );
}
