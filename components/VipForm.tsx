"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { leadSchema } from "@/lib/lead";
export function VipForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (pending) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const parsed = leadSchema.safeParse(data);
    setNotice(""); setErrors({});
    if (!parsed.success) { setErrors(parsed.error.flatten().fieldErrors); setNotice("Please check the highlighted fields."); return; }
    setPending(true);
    try {
      const response = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const result = await response.json();
      if (!response.ok || result.success !== true) { setErrors(result.errors || {}); throw new Error(result.error || "Please try again."); }
      router.push("/thank-you");
    } catch (error) { setNotice(error instanceof Error ? error.message : "Connection failed. Please try again."); setPending(false); }
  }
  const fields = [
    { name: "fullName", label: "Full Name", type: "text", autoComplete: "name", required: true },
    { name: "email", label: "Active Email", type: "email", autoComplete: "email", required: true },
    { name: "whatsapp", label: "WhatsApp Number", type: "tel", autoComplete: "tel", required: true },
    { name: "company", label: "Office or Company Name", type: "text", autoComplete: "organization" },
    { name: "eventDate", label: "Event Date", type: "date", autoComplete: "off" },
  ];
  return <form onSubmit={submit} noValidate className="vip-form" aria-busy={pending}>
    <div className="vip-form-grid">{fields.map(field => <div key={field.name}><label htmlFor={field.name}>{field.label} <span>{field.required ? "*" : "(optional)"}</span></label><input {...field} id={field.name} disabled={pending} maxLength={field.name === "email" ? 254 : field.name === "whatsapp" ? 30 : 160} aria-invalid={!!errors[field.name]} aria-describedby={errors[field.name] ? `${field.name}-error` : undefined} />{errors[field.name] && <p className="vip-error" id={`${field.name}-error`}>{errors[field.name]?.[0]}</p>}</div>)}</div>
    <label htmlFor="message">Anything You Want to Say <span>(optional)</span></label><textarea id="message" name="message" rows={4} maxLength={2000} disabled={pending} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />{errors.message && <p className="vip-error" id="message-error">{errors.message[0]}</p>}
    <div className="vip-trap" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <p role="alert" className="vip-error">{notice}</p><button className="vip-button" type="submit" disabled={pending}>{pending ? "Requesting your pass…" : "Get My Free VIP Pass"}</button><p className="vip-privacy">We respect your privacy. No spam.</p>
  </form>;
}
