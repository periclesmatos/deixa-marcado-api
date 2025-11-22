import { z } from "zod";

export const clientResponseSchema = z.object({
  id: z.string(),
  name: z.string(),
  phone: z.string(),
  birthDate: z.date(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type clientResponseSchema = z.infer<typeof clientResponseSchema>;
