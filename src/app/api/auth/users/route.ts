import { NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { getAuthUser, requireAdmin } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const user = await getAuthUser(req);
  const denied = requireAdmin(user);
  if (denied) return denied;

  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  });

  return Response.json({ success: true, data: { users } });
}

export async function POST(req: NextRequest) {
  const user = await getAuthUser(req);
  const denied = requireAdmin(user);
  if (denied) return denied;

  try {
    const { name, email, password, role } = await req.json();
    if (!name || !email || !password) {
      return Response.json({ success: false, message: "Name, email, and password required" }, { status: 400 });
    }

    const exists = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    if (exists) {
      return Response.json({ success: false, message: "Email already registered" }, { status: 400 });
    }

    const created = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        password: await bcrypt.hash(password, 12),
        role: role === "admin" ? "admin" : "teacher",
      },
      select: { id: true, name: true, email: true, role: true, createdAt: true },
    });

    return Response.json({ success: true, data: { user: created } }, { status: 201 });
  } catch {
    return Response.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
