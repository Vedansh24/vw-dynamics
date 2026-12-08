import { z } from "zod";

export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number."),
  businessType: z
    .string()
    .trim()
    .min(1, "Please select what we are building together."),
  requirement: z
    .string()
    .trim()
    .min(10, "Please share a few lines about your workflow or goal."),
});

export type LeadFormValues = z.infer<typeof leadSchema>;
