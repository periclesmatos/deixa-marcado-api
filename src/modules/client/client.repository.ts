import { prisma } from "../shared/lib/prisma.js";
import type { IClientRepository } from "./client.repositry.interface.js";
import type { Client } from "../../../generated/prisma/client.js";

export class ClientRepository implements IClientRepository {
  async create(data: {
    name: string;
    phone: string;
    birthDate: Date;
  }): Promise<Client> {
    return prisma.client.create({
      data,
    });
  }

  async findByPhone(phone: string): Promise<Client | null> {
    return prisma.client.findUnique({
      where: { phone },
    });
  }

  async findAll(): Promise<Client[]> {
    return prisma.client.findMany();
  }
}
