import type { IClientRepository } from "./client.repositry.interface.js";
import { HttpError } from "../shared/errors/http-error.js";

export class ClientService {
  constructor(private readonly clientRepository: IClientRepository) {}

  async create(data: { name: string; phone: string; birthDate: Date }) {
    const existingClient = await this.clientRepository.findByPhone(data.phone);
    if (existingClient) {
      throw new HttpError(400, "Telefone já cadastrado");
    }
    const client = await this.clientRepository.create(data);
    return client;
  }

  async findByPhone(phone: string) {
    const client = await this.clientRepository.findByPhone(phone);
    if (!client) {
      throw new HttpError(404, "Cliente não encontrado");
    }
    return client;
  }

  async findAll() {
    return this.clientRepository.findAll();
  }
}
