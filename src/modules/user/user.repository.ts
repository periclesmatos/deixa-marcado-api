import { prisma } from "../../shared/prisma/client.js";
import type { IUserRepository } from "./user.interface.js";
import type { User } from '../../../generated/prisma/client.js';

export class UserRepository implements IUserRepository {
  async create(name: string, phone: string, birthDate: Date): Promise<User> {
    return prisma.user.create({
      data: {
        name,
        phone,
        birthDate,
      },
    });
  }

  async findByPhone(phone: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: {
        phone,
      },
    });
  }

  async getUsers(): Promise<User[]> {
    return prisma.user.findMany();
  }
}