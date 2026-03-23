"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { useAuth } from "@/hooks/useAuth";

interface DashboardLayoutProps {
  children: ReactNode;
  userEmail?: string;
}

// ⚠️ SECURITY NOTE: This navigation is frontend-only and not secure for production.
// Real applications must validate user roles and permissions on the backend.

export default function DashboardLayout({ children, userEmail }: DashboardLayoutProps) {
  const pathname = usePathname();
  const { role, userEmail: authUserEmail, logout, isLoading } = useAuth();

  const displayEmail = authUserEmail || userEmail || "user@company.com";

  // Navigation items visible based on role
  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: "📊", roles: ["admin", "employee"] },
    { name: "Admin", path: "/admin", icon: "⚙️", roles: ["admin"] },
  ];

  // Filter nav items based on current user's role
  const visibleNavItems = navItems.filter(
    item => role && (item.roles as string[]).includes(role)
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#334155] border-t-[#2563eb] rounded-full animate-spin"></div>
          <p className="text-[#94a3b8]">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#0f172a]">
      {/* Sidebar */}
      <div className="w-64 bg-[#1e293b] border-r border-[#334155] flex flex-col">
        <div className="p-6 border-b border-[#334155]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">▲</span>
            </div>
            <div>
              <h2 className="text-[#e2e8f0] font-bold text-sm">TechNova</h2>
              <p className="text-[#94a3b8] text-xs">Solutions</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {visibleNavItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                pathname === item.path
                  ? "bg-[#2563eb] text-white"
                  : "text-[#94a3b8] hover:bg-[#334155] hover:text-[#e2e8f0]"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-[#334155] space-y-2">
          <p className="text-xs text-[#94a3b8] px-4">Role: <span className="font-semibold text-[#2563eb]">{role?.toUpperCase()}</span></p>
          <button
            onClick={logout}
            className="w-full px-4 py-2 text-[#e2e8f0] hover:bg-[#334155] rounded-lg transition-colors text-sm font-medium"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-[#1e293b] border-b border-[#334155] px-8 py-4 flex items-center justify-between">
          <h1 className="text-[#e2e8f0] text-xl font-bold">TechNova Solutions</h1>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold">
                {displayEmail.charAt(0).toUpperCase()}
              </div>
              <span className="text-[#94a3b8] text-sm">{displayEmail}</span>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto">
          {children}
        </div>
      </div>
    </div>
  );
}
