import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#0f172a] relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-slate-500/5"></div>
      <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-slate-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 text-center">
        {/* Logo/Icon */}
        <div className="mb-8 inline-block">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl hover:shadow-2xl transition-shadow">
            <span className="text-white text-4xl font-bold">▲</span>
          </div>
        </div>

        {/* Company Name */}
        <h1 className="text-5xl font-bold text-[#e2e8f0] mb-2">
          TechNova Solutions
        </h1>
        <p className="text-[#94a3b8] text-lg mb-12 max-w-md mx-auto">
          Enterprise solutions for modern security challenges
        </p>

        {/* Login Button */}
        <Link href="/login">
          <button className="px-8 py-4 bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] hover:from-[#1d4ed8] hover:to-[#1e40af] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95 inline-flex items-center gap-2">
            <span>Employee Login</span>
            <span>→</span>
          </button>
        </Link>

        {/* Footer Text */}
        <p className="mt-12 text-[#64748b] text-sm font-mono">
          Internal Portal v1.0
        </p>
      </div>
    </main>
  );
}
