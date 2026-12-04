// All backend knowledge lives here. If your existing services/ folder already
// fetches products/categories, call it from getProducts/getCategories instead
// and keep the mapping so the UI keeps receiving the same shapes.
const BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000";
const ENDPOINTS = { products: "/products", categories: "/categories", order: (id) => `/orders/${encodeURIComponent(id)}`, contact: "/contact" };

const slug = (t) => String(t).toLowerCase().replace(/&/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const mapProduct = (r) => ({
  id: r.id,
  name: r.name,
  category: r.category?.name ?? r.category ?? "",
  image: r.image_url ?? r.image ?? `/images/products/${slug(r.name)}.jpg`,
  price: Number(r.price),
  oldPrice: r.old_price ? Number(r.old_price) : null,
  unit: r.unit ?? "kg",
  rating: Number(r.rating ?? 4.8),
  reviews: Number(r.reviews ?? 0),
  badges: r.badges ?? (r.is_best_seller ? ["Best Seller"] : []),
});

async function get(path) {
  const res = await fetch(BASE + path);
  if (!res.ok) throw new Error(`${path} failed: ${res.status}`);
  return res.json();
}

// Return [] if the backend is down so pages still render an empty state.
export async function getProducts() {
  try { return (await get(ENDPOINTS.products)).map(mapProduct); } catch { return []; }
}
export async function getCategories() {
  try {
    return (await get(ENDPOINTS.categories)).map((c) => ({
      name: c.name, count: c.product_count ?? c.count ?? 0, image: c.image_url ?? c.image ?? `/images/categories/${slug(c.name)}.jpg`,
    }));
  } catch { return []; }
}
export async function getOrder(id, phone) {
  const q = phone ? `?phone=${encodeURIComponent(phone)}` : "";
  const r = await get(ENDPOINTS.order(id) + q);
  return { id: String(r.id ?? id), status: r.status ?? "Processing", total: r.total ? Number(r.total) : null, eta: r.eta ?? null };
}
export async function sendContact(body) {
  const res = await fetch(BASE + ENDPOINTS.contact, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error("contact failed");
}
export const kes = (n) => "KES " + Number(n).toLocaleString("en-KE", { minimumFractionDigits: 2 });
