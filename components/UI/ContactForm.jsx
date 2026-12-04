"use client";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { sendContact } from "@/lib/api";

const input = "mt-1.5 w-full rounded-2xl border border-line bg-white px-4 py-3.5";

export default function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();
  async function onSubmit(values) {
    try { await sendContact(values); toast.success("Message sent. We will get back to you shortly."); reset(); }
    catch { toast.error("Message not sent. Please try again or call us."); }
  }
  const err = (e) => e && <span className="text-sm text-brand">{e.message}</span>;
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <label className="block">Name<input className={input} {...register("name", { required: "Your name is required" })} />{err(errors.name)}</label>
      <label className="block">Phone<input className={input} {...register("phone", { required: "Your phone number is required", pattern: { value: /^[+\d][\d\s-]{8,}$/, message: "Enter a valid phone number" } })} />{err(errors.phone)}</label>
      <label className="block">Message<textarea rows={5} className={input} {...register("message", { required: "Write a short message" })} />{err(errors.message)}</label>
      <button disabled={isSubmitting} className="rounded-full bg-brand px-8 py-4 font-semibold text-white disabled:opacity-60">{isSubmitting ? "Sending…" : "Send message"}</button>
    </form>
  );
}
