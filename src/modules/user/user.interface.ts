import type { User } from '../../../generated/prisma/client.js';

export interface IUserRepository {
  create(name: string, phone: string, birthDate: Date): Promise<User>;
  findByPhone(phone: string): Promise<User | null>;
  getUsers(): Promise<User[]>;
}