import { Gender, StudentStatus } from "@/types";

export function validateStudentBody(body: Record<string, unknown>): string | null {
  const required = [
    "studentId",
    "firstName",
    "lastName",
    "email",
    "phone",
    "dateOfBirth",
    "gender",
    "course",
    "department",
    "enrollmentDate",
  ];
  for (const field of required) {
    if (!body[field] || String(body[field]).trim() === "") {
      return `${field} is required`;
    }
  }
  if (!["male", "female", "other"].includes(body.gender as string)) {
    return "Invalid gender";
  }
  if (body.status && !["active", "inactive", "graduated"].includes(body.status as string)) {
    return "Invalid status";
  }
  return null;
}

export function parseStudentInput(body: Record<string, unknown>) {
  return {
    studentId: String(body.studentId).trim(),
    firstName: String(body.firstName).trim(),
    lastName: String(body.lastName).trim(),
    email: String(body.email).trim().toLowerCase(),
    phone: String(body.phone).trim(),
    dateOfBirth: new Date(String(body.dateOfBirth)),
    gender: body.gender as Gender,
    course: String(body.course).trim(),
    department: String(body.department).trim(),
    enrollmentDate: new Date(String(body.enrollmentDate)),
    status: (body.status as StudentStatus) || "active",
    address: String(body.address || "").trim(),
  };
}
