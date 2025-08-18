"use server";

import { cookies } from "next/headers";
import { hashPassword, verifyPassword, createJWT, verifyJWT } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// type JWTPayload = {
//   sessionId: string;
//   userId: string;
//   [key: string]: unknown;
// };

export async function register({
  name,
  username,
  email,
  password,
}: {
  name: string;
  username: string;
  email: string;
  password: string;
}) {
  const hashed = await hashPassword(password);

  const user = await prisma.user.create({
    data: { name, username, email, password: hashed },
  });

  if (!user) {
    return { success: false, message: "User not found" };
  }
  return { success: true, message: "User created successfully" };
}

export async function login({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    return { success: false, message: "User not found" };
  }

  const isValid = await verifyPassword(password, user.password);
  if (!isValid) {
    return { success: false, message: "Invalid credentials" };
  }

  // Create session row
  const session = await prisma.session.create({
    data: {
      userId: user.id,
      expireAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days
    },
  });

  // Create JWT for cookie
  const token = await createJWT({ sessionId: session.id, userId: user.id });

  // Save cookie
  (await cookies()).set("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  // return { success: true, user };
  return { success: true, message: "Login successful" };
}

export async function logout() {
  const payload = await getSession();
  if (!payload.success) {
    return { success: false, message: "Failed to retrieve session" };
  }

  await prisma.session.deleteMany({
    where: { userId: payload.user?.userId as string },
  });

  (await cookies()).delete("session");
  return { success: true, message: "Logout successful" };
}

export async function getSession() {
  const session = (await cookies()).get("session");
  if (!session) {
    return { success: false, message: "No active session" };
  }

  const payload = await verifyJWT(session.value);
  if (!payload) {
    return { success: false, message: "Invalid session" };
  }

  return {
    success: true,
    user: payload,
    message: "Session retrieved successfully",
  };
}

export async function getUserFromSession() {
  const payload = await getSession();

  const sessionId = payload.user?.userId;
  if (typeof sessionId !== "string") {
    return { success: false, message: "Invalid session ID" };
  }
  const session = await prisma.session.findUnique({
    where: { id: payload.user?.sessionId as string },
    include: { user: true },
  });
  if (!session) {
    return { success: false, message: "User not found" };
  }

  return { success: true, session };
}
