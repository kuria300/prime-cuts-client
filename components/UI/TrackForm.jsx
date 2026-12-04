"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { getOrder, kes } from "@/lib/api";

const STAGES = ["Processing", "Packed", "Out for delivery", "Delivered"];
const input = "w-full rounded-2xl border border-line bg-white px-4 py-3.5";

export default function TrackForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [order, setOrder] = useState(null);

  async function onSubmit({ id, phone }) {
    setOrder(null);
    try { setOrder(await getOrder(id.trim(), phone?.trim() || undefined)); }
    catch { toast.error("We could not find that order. Check the order number and phone you used at checkout."); }
  }
  const idx = order ? Math.max(0, STAGES.findIndex((s) => s.toLowerCase() === order.status.toLowerCase())) : -1;

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <label className="block">Order number
          <input className={input} placeholder="e.g. 1042" {...register("id", { required: "Enter your order number" })} />
          {errors.id && <span className="text-sm text-brand">{errors.id.message}</span>}</label>
        <label className="block">Phone number (optional)<input className={input} placeholder="07XX XXX XXX" {...register("phone")} /></label>
        <button disabled={isSubmitting} className="rounded-full bg-brand px-8 py-4 font-semibold text-white disabled:opacity-60">{isSubmitting ? "Checking…" : "Track order"}</button>
      </form>
      {order && (
        <div className="mt-6 space-y-1 rounded-3xl border border-line bg-white p-5">
          <b>Order #{order.id}</b><p>Status: {order.status}</p>
          {order.total && <p>Total: {kes(order.total)}</p>}{order.eta && <p>Expected: {order.eta}</p>}
          <div className="flex gap-2 pt-4">{STAGES.map((s, i) => <span key={s} className={`flex-1 rounded-xl px-2 py-2.5 text-center text-sm ${i <= idx ? "bg-brand text-white" : "bg-black/5 text-ink/60"}`}>{s}</span>)}</div>
        </div>
      )}
    </>
  );
}
