import { Router } from 'express';
import { createUser, getUsers, validateCreateUser } from './user.controller.js';

const userRoutes = Router();

userRoutes.post('/', validateCreateUser, createUser);
userRoutes.get('/', getUsers);

export default userRoutes;