import { Request, Response } from "express";

import { UserService } from "./user.service.js";
import { UserRepository } from "./user.repository.js";
import { CreateUserSchema } from "./dto/create-user.dto.js";
import { validateRequest } from "../../shared/middlewares/validate.js";

const userRepository = new UserRepository();
const userService = new UserService(userRepository);

export const createUser = async (req: Request, res: Response) => {
  const data = req.body as {name: string; phone: string; birthDate: Date};
  const user = await userService.create(data);
  return res.status(201).json(user);
}

export const getUsers = async (req: Request, res: Response) => {
  const users = await userService.getUsers();
  return res.status(200).json(users);
}

export const validateCreateUser = validateRequest(CreateUserSchema);
