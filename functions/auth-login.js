import jwt from "jsonwebtoken";
import { supabase, JWT_SECRET } from "./_config.js";
import { rateLimit } from "./_rateLimit.js";

export const handler = async (event) => {
  const ip = event.headers["x-forwarded-for"] || "unknown";

  if (!rateLimit(ip, 5)) {
    return { statusCode: 429, body: "Too many requests" };
  }

  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const { email, password } = JSON.parse(event.body);

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { statusCode: 401, body: "Invalid credentials" };
  }

  const token = jwt.sign(
    {
      uid: data.user.id,
      email: data.user.email,
      role: "admin",
    },
    JWT_SECRET,
    { expiresIn: "7d" }
  );

  return {
    statusCode: 200,
    body: JSON.stringify({ token }),
  };
};
