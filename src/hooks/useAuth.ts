"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// ⚠️ SECURITY NOTE: This authentication is frontend-only and not secure for production.
// Real applications must validate authentication and authorization on the backend.
// This demo is for educational/cybersecurity demonstration purposes only.

interface AuthState {
  isLoggedIn: boolean;
  role: "admin" | "employee" | null;
  userEmail: string | null;
}

export function useAuth() {
  const [authState, setAuthState] = useState<AuthState>({
    isLoggedIn: false,
    role: null,
    userEmail: null,
  });
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Load auth state from localStorage on mount
  useEffect(() => {
    const loadAuthState = () => {
      try {
        const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
        const role = (localStorage.getItem("role") as "admin" | "employee") || null;
        const userEmail = localStorage.getItem("userEmail");

        setAuthState({
          isLoggedIn,
          role,
          userEmail,
        });
      } catch (error) {
        console.error("Error loading auth state:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadAuthState();
  }, []);

  const login = (email: string, role: "admin" | "employee") => {
    try {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", role);
      localStorage.setItem("userEmail", email);

      setAuthState({
        isLoggedIn: true,
        role,
        userEmail: email,
      });
    } catch (error) {
      console.error("Error saving auth state:", error);
    }
  };

  const logout = () => {
    try {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("role");
      localStorage.removeItem("userEmail");

      setAuthState({
        isLoggedIn: false,
        role: null,
        userEmail: null,
      });

      router.push("/login");
    } catch (error) {
      console.error("Error logging out:", error);
      router.push("/login");
    }
  };

  return {
    ...authState,
    isLoading,
    login,
    logout,
  };
}
