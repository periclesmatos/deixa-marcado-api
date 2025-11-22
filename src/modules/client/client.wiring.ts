import { ClientController } from "./client.controller.js";
import { ClientRepository } from "./client.repository.js";
import { ClientService } from "./client.service.js";

const clientRepository = new ClientRepository();
const clientService = new ClientService(clientRepository);
export const clientController = new ClientController(clientService);
