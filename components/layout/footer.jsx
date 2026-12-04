import Link from "next/link";
import { getCategories } from "@/lib/api";

export default async function Footer() {
  const categories = await getCategories();
  const col = "mb-4 block hover:text-white";
  return (
    <footer className="mt-20 bg-brand-dark pb-8 pt-16 text-white/85">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div><h4 className="mb-5 font-display text-2xl font-bold text-white">Prime Cuts</h4>
            <p>Nairobi&apos;s fresh halal meat delivery. Chicken, beef, mutton, fish and seafood — cut to order and delivered to your door.</p></div>
          <div><h4 className="mb-5 text-xl font-semibold text-white">Quick Links</h4>
            <Link className={col} href="/">Home</Link><Link className={col} href="/shop">Shop All</Link>
            <Link className={col} href="/track">Track Order</Link><Link className={col} href="/contact">Contact Us</Link></div>
          <div><h4 className="mb-5 text-xl font-semibold text-white">Shop by Category</h4>
            {categories.map((c) => <Link key={c.name} className={col} href={`/shop?category=${encodeURIComponent(c.name)}`}>{c.name}</Link>)}</div>
          <div><h4 className="mb-5 text-xl font-semibold text-white">Get in Touch</h4>
            <a className={col} href="tel:+254700123456">+254 700 123 456</a>
            <a className={col} href="mailto:hello@primecuts.co.ke">hello@primecuts.co.ke</a>
            <p className="mb-4">Biashara Street, Nairobi CBD, Kenya</p><p>Mon–Fri 9:00–20:00 · Sat 11:00–15:00</p></div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6">© 2026 Prime Cuts. All rights reserved. Halal certified fresh meat delivery in Nairobi. We accept M-Pesa and cards.</p>
      </div>
    </footer>
  );
}
