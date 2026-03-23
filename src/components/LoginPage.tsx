"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

const USERS = [
  { email: "admin@company.com", password: "Admin@123", role: "admin" as const },
  { email: "user1@company.com", password: "123456", role: "employee" as const },
  { email: "user2@company.com", password: "password", role: "employee" as const },
  { email: "user3@company.com", password: "welcome123", role: "employee" as const },
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const router = useRouter();
  const { isLoggedIn: isAlreadyLoggedIn, role: userRole, isLoading: authLoading, login } = useAuth();

  // Redirect if already logged in
  useEffect(() => {
    if (!authLoading) {
      if (isAlreadyLoggedIn && userRole) {
        if (userRole === "admin") {
          router.push("/admin");
        } else {
          router.push("/dashboard");
        }
      }
      setIsCheckingAuth(false);
    }
  }, [isAlreadyLoggedIn, userRole, authLoading, router]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const user = USERS.find(
      (u) => (u.email === email || u.email.split("@")[0] === email) && u.password === password
    );
    
    if (user) {
      // Store auth info in localStorage via useAuth hook
      login(user.email, user.role);
      
      // Redirect based on role
      if (user.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
    } else {
      setError("Invalid email or password. Please try again.");
      setIsLoading(false);
    }
  }

  // Show loading while checking auth status
  if (authLoading || isCheckingAuth) {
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
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-slate-500/5"></div>
      <form onSubmit={handleLogin} className="relative w-full max-w-md mx-4">
        <div className="bg-[#1e293b] rounded-2xl shadow-2xl p-8 border border-[#334155]">
          <div className="text-center mb-8">
            <div className="inline-block mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white text-xl font-bold">▲</span>
              </div>
            </div>
            <h1 className="text-2xl font-bold text-[#e2e8f0] mb-1">TechNova Solutions</h1>
            <p className="text-[#94a3b8] text-sm">Employee Portal</p>
          </div>
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-[#e2e8f0] mb-2">Email or Username</label>
              <input
                type="text"
                placeholder="admin@company.com"
                className="w-full px-4 py-3 bg-[#0f172a] border border-[#334155] rounded-xl text-[#e2e8f0] placeholder-[#94a3b8] focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/30 outline-none transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                autoFocus
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#e2e8f0] mb-2">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-[#0f172a] border border-[#334155] rounded-xl text-[#e2e8f0] placeholder-[#94a3b8] focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/30 outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>
          {error && (
            <div className="mb-6 p-4 bg-[#7f1d1d] border border-[#dc2626] rounded-lg flex items-start gap-3">
              <span className="text-[#fca5a5] text-lg">⚠</span>
              <p className="text-[#fca5a5] text-sm">{error}</p>
            </div>
          )}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] hover:from-[#1d4ed8] hover:to-[#1e40af] disabled:from-[#475569] disabled:to-[#475569] text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <span className="inline-block animate-spin">⟳</span>
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>
          <div className="mt-6 pt-6 border-t border-[#334155] text-center text-xs text-[#94a3b8]">
            <p>Demo credentials:</p>
            <p className="mt-1 font-mono text-[#64748b]">admin@company.com / Admin@123</p>
          </div>
        </div>
      </form>
    </div>
  );
}
