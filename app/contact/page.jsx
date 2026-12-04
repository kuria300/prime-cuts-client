import ContactForm from "@/components/UI/contact-form";

export const metadata = { title: "Contact — Prime Cuts" };

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-7xl gap-14 px-6 py-14 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <h1 className="font-display text-5xl font-bold tracking-tight">Contact us</h1>
        <p className="mb-8 mt-3 text-lg text-ink/60">Questions about an order, custom cuts or delivery? We are a call away.</p>
        <p className="mb-4"><b>Phone</b><br /><a href="tel:+254700123456">+254 700 123 456</a></p>
        <p className="mb-4"><b>Email</b><br /><a href="mailto:hello@primecuts.co.ke">hello@primecuts.co.ke</a></p>
        <p className="mb-4"><b>Address</b><br />Biashara Street, Nairobi CBD</p>
        <p><b>Hours</b><br />Mon–Fri 9:00–20:00 · Sat 11:00–15:00</p>
      </div>
      <ContactForm />
    </div>
  );
}
