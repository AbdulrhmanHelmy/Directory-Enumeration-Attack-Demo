import DashboardLayout from "./DashboardLayout";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  color: "blue" | "green" | "yellow" | "red";
}

function StatCard({ title, value, icon, color }: StatCardProps) {
  const colorClass = {
    blue: "bg-blue-500/10 border-blue-500/30 text-blue-400",
    green: "bg-green-500/10 border-green-500/30 text-green-400",
    yellow: "bg-yellow-500/10 border-yellow-500/30 text-yellow-400",
    red: "bg-red-500/10 border-red-500/30 text-red-400",
  }[color];

  return (
    <div className={`bg-[#1e293b] border border-[#334155] rounded-2xl p-6 shadow-lg ${colorClass} hover:border-opacity-100 transition-all`}>
      <div className="flex items-start justify-between mb-4">
        <span className="text-3xl">{icon}</span>
      </div>
      <p className="text-[#94a3b8] text-sm font-medium mb-1">{title}</p>
      <p className="text-3xl font-bold text-[#e2e8f0]">{value}</p>
    </div>
  );
}

export default function AdminPage() {
  return (
    <DashboardLayout userEmail="admin@company.com">
      <div className="p-8 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-[#e2e8f0] mb-2">Admin Dashboard</h1>
          <p className="text-[#94a3b8]">System overview and management controls</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Employees" value="152" icon="👥" color="blue" />
          <StatCard title="Active Sessions" value="37" icon="🟢" color="green" />
          <StatCard title="Pending Requests" value="12" icon="⏳" color="yellow" />
          <StatCard title="Revenue" value="$120K" icon="💰" color="green" />
        </div>

        {/* Employee Management Table */}
        <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-[#e2e8f0] mb-6 flex items-center gap-2">
            <span className="text-2xl">👤</span> Employee Management
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#334155]">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#94a3b8]">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#94a3b8]">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#94a3b8]">Role</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#94a3b8]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#334155]">
                {[{ name: "Ahmed", email: "user1@company.com", role: "Employee" }, { name: "Sara", email: "user2@company.com", role: "HR Manager" }].map((emp, idx) => (
                  <tr key={idx} className="hover:bg-[#0f172a] transition-colors">
                    <td className="px-6 py-4 text-[#e2e8f0] font-medium">{emp.name}</td>
                    <td className="px-6 py-4 text-[#94a3b8] text-sm">{emp.email}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-[#2563eb]/20 text-[#2563eb] rounded-full text-xs font-medium">{emp.role}</span>
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button className="px-3 py-1 bg-[#ef4444]/20 hover:bg-[#ef4444]/30 text-[#fca5a5] rounded-lg text-xs font-medium transition-colors">Delete</button>
                      <button className="px-3 py-1 bg-[#22c55e]/20 hover:bg-[#22c55e]/30 text-[#86efac] rounded-lg text-xs font-medium transition-colors">Promote</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Sensitive Information - WARNING STYLE */}
          <div className="bg-[#1e293b] border-l-4 border-l-[#ef4444] border border-[#334155] rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-[#e2e8f0] mb-6 flex items-center gap-2">
              <span className="text-2xl">🔐</span>
              <span className="text-[#fca5a5]">Sensitive Information</span>
            </h2>
            <div className="space-y-4 bg-[#7f1d1d]/30 p-6 rounded-xl border border-[#dc2626]/30">
              <div>
                <p className="text-[#94a3b8] text-sm font-medium mb-1">Database User</p>
                <p className="text-[#e2e8f0] font-mono bg-[#0f172a] px-3 py-2 rounded border border-[#334155]">root</p>
              </div>
              <div>
                <p className="text-[#94a3b8] text-sm font-medium mb-1">Database Password</p>
                <p className="text-[#e2e8f0] font-mono bg-[#0f172a] px-3 py-2 rounded border border-[#334155]">root123</p>
              </div>
              <div>
                <p className="text-[#94a3b8] text-sm font-medium mb-1">API Key</p>
                <p className="text-[#e2e8f0] font-mono bg-[#0f172a] px-3 py-2 rounded border border-[#334155] break-all">sk_test_ABC123XYZ</p>
              </div>
            </div>
            <p className="text-[#fca5a5] text-xs font-medium mt-4 p-3 bg-[#7f1d1d]/40 rounded-lg">⚠️ Never share these credentials with unauthorized personnel</p>
          </div>

          {/* System Controls */}
          <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-[#e2e8f0] mb-6 flex items-center gap-2">
              <span className="text-2xl">⚙️</span>
              System Controls
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-[#f59e0b]/20 hover:bg-[#f59e0b]/30 border border-[#f59e0b]/50 text-[#fcd34d] py-3 rounded-xl font-medium transition-all active:scale-95">🔄 Restart Server</button>
              <button className="bg-[#ef4444]/20 hover:bg-[#ef4444]/30 border border-[#ef4444]/50 text-[#fca5a5] py-3 rounded-xl font-medium transition-all active:scale-95">🛑 Shutdown</button>
              <button className="bg-[#2563eb]/20 hover:bg-[#2563eb]/30 border border-[#2563eb]/50 text-[#93c5fd] py-3 rounded-xl font-medium transition-all active:scale-95">💾 Backup Data</button>
              <button className="bg-[#22c55e]/20 hover:bg-[#22c55e]/30 border border-[#22c55e]/50 text-[#86efac] py-3 rounded-xl font-medium transition-all active:scale-95">📥 Export Users</button>
            </div>
          </div>
        </div>

        {/* Activity Logs */}
        <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-[#e2e8f0] mb-6 flex items-center gap-2">
            <span className="text-2xl">📋</span>
            Activity Logs
          </h2>
          <div className="space-y-3">
            {[
              { text: "Admin logged in", time: "2 minutes ago", icon: "✓" },
              { text: "User1 updated profile", time: "15 minutes ago", icon: "✏️" },
              { text: "Failed login attempt", time: "1 hour ago", icon: "✕" },
            ].map((log, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 bg-[#0f172a] rounded-lg border border-[#334155] hover:border-[#475569] transition-colors">
                <span className="text-xl">{log.icon}</span>
                <div className="flex-1">
                  <p className="text-[#e2e8f0] font-medium">{log.text}</p>
                  <p className="text-[#94a3b8] text-xs mt-1">{log.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hidden Hint - Developer Note Style */}
        <div className="text-center pt-4">
          <p className="text-[#475569] text-xs font-mono">// Latest backups are stored in /backup directory</p>
        </div>
      </div>
    </DashboardLayout>
  );
}
