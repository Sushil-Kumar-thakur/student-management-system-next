import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthUser, unauthorized, requireAdmin } from "@/lib/auth";
import { validateStudentBody, parseStudentInput } from "@/lib/validators";
import { serializeStudent } from "@/lib/serializers";

type Params = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, { params }: Params) {
  const user = await getAuthUser(req);
  if (!user) return unauthorized();

  const { id } = await params;
  const student = await prisma.student.findUnique({ where: { id } });
  if (!student) return Response.json({ success: false, message: "Student not found" }, { status: 404 });

  return Response.json({ success: true, data: { student: serializeStudent(student) } });
}

export async function PUT(req: NextRequest, { params }: Params) {
  const user = await getAuthUser(req);
  if (!user) return unauthorized();

  try {
    const { id } = await params;
    const body = await req.json();
    const error = validateStudentBody(body);
    if (error) return Response.json({ success: false, message: error }, { status: 400 });

    if (user.role !== "admin" && body.status === "graduated") {
      return Response.json(
        { success: false, message: "Only admins can mark students as graduated" },
        { status: 403 }
      );
    }

    const data = parseStudentInput(body);
    const student = await prisma.student.update({ where: { id }, data });
    return Response.json({ success: true, data: { student: serializeStudent(student) } });
  } catch {
    return Response.json({ success: false, message: "Student not found or update failed" }, { status: 404 });
  }
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const user = await getAuthUser(req);
  const denied = requireAdmin(user);
  if (denied) return denied;

  try {
    const { id } = await params;
    await prisma.student.delete({ where: { id } });
    return Response.json({ success: true, message: "Student deleted successfully" });
  } catch {
    return Response.json({ success: false, message: "Student not found" }, { status: 404 });
  }
}
