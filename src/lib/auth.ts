import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";

const secret = new TextEncoder().encode(
  process.env.JWT_SECRET || "supersecret"
);

export async function hashPassword(password: string) {
  // ✅ use bcrypt.hash
  return await bcrypt.hash(password as string, 10);
}

export async function verifyPassword(password: string, hashed: string) {
  // ✅ use bcrypt.compare
  return await bcrypt.compare(password as string, hashed);
}

export async function createJWT(payload: Record<string, unknown>) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifyJWT(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch {
    return null;
  }
}
