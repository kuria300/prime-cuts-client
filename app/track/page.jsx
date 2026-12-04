import TrackForm from "@/components/UI/track-form";

export const metadata = { title: "Track Order — Prime Cuts" };

export default function TrackPage() {
  return (
    <div className="mx-auto max-w-xl px-6 py-14">
      <h1 className="font-display text-5xl font-bold tracking-tight">Track your order</h1>
      <p className="mb-8 mt-3 text-lg text-ink/60">Enter your order number to see where your meat is.</p>
      <TrackForm />
    </div>
  );
}
