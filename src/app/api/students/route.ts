import { NextRequest } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { getAuthUser, unauthorized } from "@/lib/auth";
import { validateStudentBody, parseStudentInput } from "@/lib/validators";
import { serializeStudent } from "@/lib/serializers";

export async function GET(req: NextRequest) {
  const user = await getAuthUser(req);
  if (!user) return unauthorized();

  const { searchParams } = new URL(req.url);
  const page = Math.max(1, parseInt(searchParams.get("page") || "1"));
  const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "10")));
  const skip = (page - 1) * limit;
  const search = searchParams.get("search") || "";
  const status = searchParams.get("status") || "";

  const where: Prisma.StudentWhereInput = {};
  if (status) where.status = status as Prisma.EnumStudentStatusFilter["equals"];
  if (search) {
    where.OR = [
      { firstName: { contains: search, mode: "insensitive" } },
      { lastName: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
      { studentId: { contains: search, mode: "insensitive" } },
    ];
  }

  const [students, total] = await Promise.all([
    prisma.student.findMany({ where, orderBy: { createdAt: "desc" }, skip, take: limit }),
    prisma.student.count({ where }),
  ]);

  return Response.json({
    success: true,
    data: {
      students: students.map(serializeStudent),
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    },
  });
}

export async function POST(req: NextRequest) {
  const user = await getAuthUser(req);
  if (!user) return unauthorized();

  try {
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
    const existing = await prisma.student.findFirst({
      where: { OR: [{ email: data.email }, { studentId: data.studentId }] },
    });
    if (existing) {
      return Response.json({ success: false, message: "Student ID or email already exists" }, { status: 400 });
    }

    const student = await prisma.student.create({
      data: { ...data, createdById: user.id },
    });

    return Response.json({ success: true, data: { student: serializeStudent(student) } }, { status: 201 });
  } catch {
    return Response.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
