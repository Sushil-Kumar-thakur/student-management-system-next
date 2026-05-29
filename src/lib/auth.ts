import jwt, { SignOptions } from "jsonwebtoken";
import { NextRequest } from "next/server";
import { prisma } from "./prisma";

export interface JwtPayload {
  userId: string;
}

export const signToken = (userId: string) => {
  const options: SignOptions = {
    expiresIn: (process.env.JWT_EXPIRES_IN || "7d") as SignOptions["expiresIn"],
  };
  return jwt.sign({ userId }, process.env.JWT_SECRET!, options);
};

export const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
};

export const getAuthUser = async (req: NextRequest) => {
  const authHeader = req.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;

  try {
    const token = authHeader.split(" ")[1];
    const { userId } = verifyToken(token);
    return prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, role: true },
    });
  } catch {
    return null;
  }
};

export const unauthorized = () =>
  Response.json({ success: false, message: "Not authorized" }, { status: 401 });

export const forbidden = () =>
  Response.json({ success: false, message: "Access denied" }, { status: 403 });

export const requireAdmin = (user: { role: string } | null) => {
  if (!user) return unauthorized();
  if (user.role !== "admin") return forbidden();
  return null;
};
