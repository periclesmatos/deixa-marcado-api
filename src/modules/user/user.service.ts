import type { IUserRepository } from "./user.interface.js";
import { HttpError } from "../../shared/errors/http-error.js";

export class UserService {
  constructor(private userRepository: IUserRepository) {}

  async create(data: {name: string; phone: string; birthDate: Date}) {
    const existingPhone = await this.userRepository.findByPhone(data.phone);
    
    if (existingPhone) {
      throw new HttpError(409, 'Telefone já cadastrado');
    }

    return this.userRepository.create(data.name, data.phone, data.birthDate);
  }

  async getUsers() {
    return this.userRepository.getUsers();
  }
}