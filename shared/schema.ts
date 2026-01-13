import { z } from "zod";

export const subjectSchema = z.object({
  id: z.string(),
  name: z.string(),
  presents: z.number().default(0),
  absents: z.number().default(0),
});

export type Subject = z.infer<typeof subjectSchema>;

export const defaultSubjects: string[] = [
  "Calculus",
  "CPP",
  "PHY",
  "BEE",
  "SSD",
  "EMS",
  "BEC",
  "NSS"
];
