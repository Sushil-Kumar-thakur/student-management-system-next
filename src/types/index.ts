export type UserRole = "admin" | "teacher";
export type StudentStatus = "active" | "inactive" | "graduated";
export type Gender = "male" | "female" | "other";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt?: string;
}

export interface Student {
  id: string;
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: Gender;
  course: string;
  department: string;
  enrollmentDate: string;
  status: StudentStatus;
  address: string;
  createdAt: string;
  updatedAt: string;
}

export interface Stats {
  total: number;
  active: number;
  inactive: number;
  graduated: number;
  byDepartment: { department: string; count: number }[];
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export interface StudentFormData {
  studentId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: Gender;
  course: string;
  department: string;
  enrollmentDate: string;
  status: StudentStatus;
  address: string;
}
