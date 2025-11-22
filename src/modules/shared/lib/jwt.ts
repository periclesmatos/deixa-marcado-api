import jwt from 'jsonwebtoken';
import { HttpError } from '../errors/http-error.js';

const JWT_SECRET = process.env.JWT_SECRET || 'your-default-secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ? parseInt(process.env.JWT_EXPIRES_IN, 10) : 1000 * 60 * 60 * 24 * 7; // default to 7 days

export const signJwt = (payload: object): string => { 
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export const verifyJwt = (token: string): object => {
  try {
    return jwt.verify(token, JWT_SECRET) as object;
  } catch (error) {
    throw new HttpError(401, 'Invalid or expired token');
  }
}