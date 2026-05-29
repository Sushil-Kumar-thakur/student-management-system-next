"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAdmin, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const linkClass = (path: string) =>
    `nav-link${pathname === path ? " active" : ""}`;

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="rgba(255,255,255,0.2)" />
          <path d="M8 24V12l8-4 8 4v12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div>
          <h1>SMS Portal</h1>
          <span>Next.js + PostgreSQL</span>
          <div className="pg-badge">PostgreSQL</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <Link href="/" className={linkClass("/")}>Dashboard</Link>
        <Link href="/students" className={linkClass("/students")}>Students</Link>
        {isAdmin && (
          <Link href="/users" className={linkClass("/users")}>Users</Link>
        )}
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <strong>{user?.name}</strong>
          <span className={`role-badge role-badge-${user?.role}`}>{user?.role}</span>
          <span className="user-email">{user?.email}</span>
        </div>
        <button
          className="btn btn-outline"
          style={{ width: "100%", color: "white", borderColor: "rgba(255,255,255,0.3)" }}
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
