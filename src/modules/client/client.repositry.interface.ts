import type { Client } from "../../../generated/prisma/client.js";

export interface IClientRepository {
  create(data: {name: string, phone: string, birthDate: Date}): Promise<Client>;
  findByPhone(phone: string): Promise<Client | null>;
  findAll(): Promise<Client[]>;
}