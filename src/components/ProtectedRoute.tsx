"use client";
import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: ("admin" | "employee")[];
  requireLogin?: boolean;
}

// ⚠️ SECURITY NOTE: This route protection is frontend-only and not secure for production.
// Real applications must validate authorization on the backend.

export function ProtectedRoute({ 
  children, 
  allowedRoles, 
  requireLogin = true 
}: ProtectedRouteProps) {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuthorization = () => {
      try {
        const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
        const role = localStorage.getItem("role") as "admin" | "employee" | null;

        // Check if user is logged in
        if (requireLogin && !isLoggedIn) {
          router.push("/login");
          setIsLoading(false);
          return;
        }

        // Check if user has the required role
        if (allowedRoles && (!role || !allowedRoles.includes(role))) {
          router.push("/login");
          setIsLoading(false);
          return;
        }

        setIsAuthorized(true);
      } catch (error) {
        console.error("Error checking authorization:", error);
        router.push("/login");
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthorization();
  }, [allowedRoles, requireLogin, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0f172a] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#334155] border-t-[#2563eb] rounded-full animate-spin"></div>
          <p className="text-[#94a3b8]">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthorized) {
    return null;
  }

  return <>{children}</>;
}
