import { z } from "zod";
const shortText = z.string().trim().max(160, "Please use 160 characters or fewer.");
export const leadSchema = z.object({
  fullName: shortText.min(2, "Enter your full name."),
  email: z.string().trim().max(254).email("Enter a valid email address."),
  whatsapp: z.string().trim().max(30).refine(value => /^(?:\+?977|00977)?9[678]\d{8}$/.test(value.replace(/[\s()-]/g, "")), "Enter a valid Nepal mobile number, e.g. +977 9860962354."),
  company: shortText.optional().default(""),
  eventDate: z.string().max(10).refine(value => { if (!value) return true; if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false; const date = new Date(`${value}T00:00:00Z`); return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value; }, "Enter a valid event date.").optional().default(""),
  message: z.string().trim().max(2000, "Please use 2,000 characters or fewer.").optional().default(""),
  website: z.string().max(200).optional().default(""),
});
