import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuthUser, unauthorized } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const user = await getAuthUser(req);
  if (!user) return unauthorized();

  const [total, active, inactive, graduated, deptGroups] = await Promise.all([
    prisma.student.count(),
    prisma.student.count({ where: { status: "active" } }),
    prisma.student.count({ where: { status: "inactive" } }),
    prisma.student.count({ where: { status: "graduated" } }),
    prisma.student.groupBy({
      by: ["department"],
      _count: { department: true },
      orderBy: { _count: { department: "desc" } },
    }),
  ]);

  return Response.json({
    success: true,
    data: {
      total,
      active,
      inactive,
      graduated,
      byDepartment: deptGroups.map((d) => ({
        department: d.department,
        count: d._count.department,
      })),
    },
  });
}
