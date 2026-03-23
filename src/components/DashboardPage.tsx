import DashboardLayout from "./DashboardLayout";

export default function DashboardPage() {
  return (
    <DashboardLayout userEmail="user1@company.com">
      <div className="p-8 space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-[#1e293b] to-[#0f172a] border border-[#334155] rounded-2xl p-8 shadow-lg">
          <h1 className="text-3xl font-bold text-[#e2e8f0] mb-2">Welcome Employee</h1>
          <p className="text-[#94a3b8]">Here is your company overview and important information.</p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Announcements Card */}
          <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-8 shadow-lg">
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#e2e8f0] mb-6">
              <span className="text-2xl">📢</span>
              Announcements
            </h2>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="text-[#22c55e] font-bold min-w-fit">•</span>
                <span className="text-[#e2e8f0] text-sm">Quarterly meeting on Friday at 10am.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#22c55e] font-bold min-w-fit">•</span>
                <span className="text-[#e2e8f0] text-sm">New security policies released.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#22c55e] font-bold min-w-fit">•</span>
                <span className="text-[#e2e8f0] text-sm">Office WiFi maintenance this weekend.</span>
              </li>
            </ul>
          </div>

          {/* Tasks Card */}
          <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-8 shadow-lg">
            <h2 className="flex items-center gap-2 text-xl font-bold text-[#e2e8f0] mb-6">
              <span className="text-2xl">✓</span>
              My Tasks
            </h2>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="text-[#2563eb] font-bold min-w-fit">○</span>
                <span className="text-[#e2e8f0] text-sm">Update your profile information.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#2563eb] font-bold min-w-fit">○</span>
                <span className="text-[#e2e8f0] text-sm">Complete cybersecurity training.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#2563eb] font-bold min-w-fit">○</span>
                <span className="text-[#e2e8f0] text-sm">Submit Q1 project report.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-8 shadow-lg">
          <h2 className="flex items-center gap-2 text-xl font-bold text-[#e2e8f0] mb-6">
            <span className="text-2xl">👤</span>
            Profile Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0f172a] p-4 rounded-lg border border-[#334155]">
              <p className="text-[#94a3b8] text-sm font-medium mb-1">Name</p>
              <p className="text-[#e2e8f0] font-semibold">John Employee</p>
            </div>
            <div className="bg-[#0f172a] p-4 rounded-lg border border-[#334155]">
              <p className="text-[#94a3b8] text-sm font-medium mb-1">Email</p>
              <p className="text-[#e2e8f0] font-semibold text-sm">user1@company.com</p>
            </div>
            <div className="bg-[#0f172a] p-4 rounded-lg border border-[#334155]">
              <p className="text-[#94a3b8] text-sm font-medium mb-1">Role</p>
              <p className="text-[#e2e8f0] font-semibold">Employee</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
