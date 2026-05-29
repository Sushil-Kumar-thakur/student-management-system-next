import { Student as PrismaStudent } from "@prisma/client";
import { Student } from "@/types";

export function serializeStudent(s: PrismaStudent): Student {
  return {
    id: s.id,
    studentId: s.studentId,
    firstName: s.firstName,
    lastName: s.lastName,
    email: s.email,
    phone: s.phone,
    dateOfBirth: s.dateOfBirth.toISOString(),
    gender: s.gender,
    course: s.course,
    department: s.department,
    enrollmentDate: s.enrollmentDate.toISOString(),
    status: s.status,
    address: s.address,
    createdAt: s.createdAt.toISOString(),
    updatedAt: s.updatedAt.toISOString(),
  };
}
