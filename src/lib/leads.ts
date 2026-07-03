import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

export const leadSchema = z.object({
  type: z.enum(["contact", "quote", "consultation", "newsletter", "training"]),
  name: z.string().trim().max(200).optional(),
  email: z.string().trim().email({ message: "Please enter a valid email" }).max(255),
  phone: z.string().trim().max(40).optional(),
  organization: z.string().trim().max(200).optional(),
  service_slug: z.string().trim().max(120).optional(),
  industry_slug: z.string().trim().max(120).optional(),
  program_slug: z.string().trim().max(120).optional(),
  message: z.string().trim().max(5000).optional(),
  preferred_date: z.string().optional(),
  source_page: z.string().max(255).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

export async function submitLead(input: LeadInput) {
  const parsed = leadSchema.safeParse(input);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    throw new Error(first?.message ?? "Invalid form data");
  }
  const { error } = await supabase.from("leads").insert(parsed.data);
  if (error) throw new Error(error.message);
  return true;
}
