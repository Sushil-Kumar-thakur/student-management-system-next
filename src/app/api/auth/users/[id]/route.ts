import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthUser, requireAdmin } from "@/lib/auth";

type Params = { params: Promise<{ id: string }> };

export async function DELETE(req: NextRequest, { params }: Params) {
  const user = await getAuthUser(req);
  const denied = requireAdmin(user);
  if (denied) return denied;

  const { id } = await params;
  if (user!.id === id) {
    return Response.json({ success: false, message: "You cannot delete your own account" }, { status: 400 });
  }

  try {
    await prisma.user.delete({ where: { id } });
    return Response.json({ success: true, message: "User deleted" });
  } catch {
    return Response.json({ success: false, message: "User not found" }, { status: 404 });
  }
}
