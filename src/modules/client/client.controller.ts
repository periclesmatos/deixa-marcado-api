import { Request, Response } from "express";
import { ClientService } from "./client.service.js";
import { createClientSchema } from "./schemas/create-client.schema.js";
import { clientResponseSchema } from "./schemas/client-response.schema.js";

export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  create = async (req: Request, res: Response) => {
    const data = createClientSchema.parse(req.body);
    const client = await this.clientService.create(data);
    const clientResponse = clientResponseSchema.parse(client);
    return res
      .status(201)
      .location(`/clients/${client.id}`)
      .json(clientResponse);
  };

  findByPhone = async (req: Request, res: Response) => {
    const { phone } = req.params;
    const client = await this.clientService.findByPhone(phone);
    const clientResponse = clientResponseSchema.parse(client);
    return res.status(200).json(clientResponse);
  };

  findAll = async (req: Request, res: Response) => {
    const clients = await this.clientService.findAll();
    const clientsResponse = clients.map((client) =>
      clientResponseSchema.parse(client)
    );
    return res.status(200).json(clientsResponse);
  };
}
