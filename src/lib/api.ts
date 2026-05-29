import { User, Student, Stats, Pagination, StudentFormData } from "@/types";

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await res.json();
  if (!res.ok) {
    if (res.status === 401 && typeof window !== "undefined" && !window.location.pathname.includes("/login")) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    throw new Error(data.message || "Request failed");
  }
  return data.data as T;
}

export const login = (email: string, password: string) =>
  request<{ user: User; token: string }>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const getMe = () => request<{ user: User }>("/api/auth/me");

export const fetchUsers = () => request<{ users: User[] }>("/api/auth/users").then((d) => d.users);

export const createUser = (payload: {
  name: string;
  email: string;
  password: string;
  role: "admin" | "teacher";
}) => request<{ user: User }>("/api/auth/users", { method: "POST", body: JSON.stringify(payload) }).then((d) => d.user);

export const deleteUser = (id: string) =>
  fetch(`/api/auth/users/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });

export const fetchStats = () => request<Stats>("/api/students/stats");

export const fetchStudents = (params: {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
}) => {
  const q = new URLSearchParams();
  if (params.page) q.set("page", String(params.page));
  if (params.limit) q.set("limit", String(params.limit));
  if (params.search) q.set("search", params.search);
  if (params.status) q.set("status", params.status);
  return request<{ students: Student[]; pagination: Pagination }>(`/api/students?${q}`);
};

export const createStudent = (payload: StudentFormData) =>
  request<{ student: Student }>("/api/students", { method: "POST", body: JSON.stringify(payload) });

export const updateStudent = (id: string, payload: StudentFormData) =>
  request<{ student: Student }>(`/api/students/${id}`, { method: "PUT", body: JSON.stringify(payload) });

export const deleteStudent = (id: string) =>
  fetch(`/api/students/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
  });
