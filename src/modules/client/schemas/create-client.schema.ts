import { z } from 'zod';

export const createClientSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),

  phone: z
    .string()
    .transform((v) => v.replace(/\D/g, ""))
    .refine((v) => /^[1-9][0-9]9[0-9]{8}$/.test(v), {
      message: "Telefone inválido. Formato esperado: DDD + 9 + número",
    }),

  birthDate: z
    .string()
    .regex(
      /^(0[1-9]|[12][0-9]|3[01])-(0[1-9]|1[0-2])-(19|20)\d{2}$/,
      "Data inválida. Use o formato DD-MM-AAAA"
    )
    .transform((dateStr) => {
      const [day, month, year] = dateStr.split("-");
      const iso = `${year}-${month}-${day}`;
      const date = new Date(iso);

      if (
        date.getUTCDate() !== Number(day) ||
        date.getUTCMonth() + 1 !== Number(month) ||
        date.getUTCFullYear() !== Number(year)
      ) {
        throw new Error("Data de nascimento inválida.");
      }
      
      return date;
    }),
});

export type CreateUserDtoType = z.infer<typeof createClientSchema>;