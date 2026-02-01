import jwt from "jsonwebtoken";
import { JWT_SECRET } from "./_config.js";

export function verifyAuth(headers) {
  const auth = headers.authorization;

  if (!auth) {
    throw new Error("No token");
  }

  const token = auth.replace("Bearer ", "");
  return jwt.verify(token, JWT_SECRET);
}
