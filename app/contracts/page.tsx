import PublicNav from "@/components/layout/PublicNav";
import Link from "next/link";

const statusFilters = ["All", "Active", "Completed", "Under Review", "Terminated"];

const contracts = [
  {
    id: "CON-2024-00841",
    tender: "TR-66045",
    ministry: "Ministry of IT",
    vendor: "Infosys Government BU",
    title: "State-Wide Firewall Consolidation & SOC Setup",
    category: "IT / Cybersecurity",
    value: "$2,280,000",
    startDate: "Dec 01, 2024",
    endDate: "May 31, 2025",
    progress: 42,
    status: "Active",
    statusColor: "bg-tertiary-fixed text-on-tertiary-fixed",
  },
  {
    id: "CON-2024-00728",
    tender: "TR-55102",
    ministry: "Ministry of Health",
    vendor: "GovSeller Medical Supplies",
    title: "National Health Mission — PPE Kit Supply (Q3)",
    category: "Medical / Healthcare",
    value: "$4,100,000",
    startDate: "Oct 15, 2024",
    endDate: "Jan 14, 2025",
    progress: 100,
    status: "Completed",
    statusColor: "bg-surface-container-high text-on-surface-variant",
  },
  {
    id: "CON-2024-00612",
    tender: "TR-44210",
    ministry: "Ministry of Defence",
    vendor: "BharatTech Solutions",
    title: "Secure Communication Infrastructure — Tier 1 Bases",
    category: "Defence / Telecom",
    value: "$18,400,000",
    startDate: "Sep 01, 2024",
    endDate: "Aug 31, 2026",
    progress: 28,
    status: "Active",
    statusColor: "bg-tertiary-fixed text-on-tertiary-fixed",
  },
  {
    id: "CON-2024-00590",
    tender: "TR-39881",
    ministry: "Ministry of Transport",
    vendor: "NexGen Logistics India",
    title: "Cold-Chain Pharmaceutical Distribution — Pan India",
    category: "Logistics / Cold Chain",
    value: "$6,700,000",
    startDate: "Aug 20, 2024",
    endDate: "Aug 19, 2025",
    progress: 55,
    status: "Under Review",
    statusColor: "bg-secondary-fixed text-on-secondary-fixed",
  },
  {
    id: "CON-2024-00441",
    tender: "TR-28741",
    ministry: "Ministry of Commerce",
    vendor: "InfraCore Engineering",
    title: "Central Secretariat Building Renovation — Phase I",
    category: "Construction / Civil",
    value: "$3,200,000",
    startDate: "Jul 01, 2024",
    endDate: "Dec 31, 2024",
    progress: 100,
    status: "Completed",
    statusColor: "bg-surface-container-high text-on-surface-variant",
  },
];

const stats = [
  { label: "Active Contracts", value: "284", icon: "description" },
  { label: "Total Contract Value", value: "$1.4B", icon: "payments" },
  { label: "On-Time Delivery", value: "91.2%", icon: "verified" },
  { label: "Completed YTD", value: "142", icon: "task_alt" },
];

export default function ContractsPage() {
  return (
    <div className="bg-surface text-on-background min-h-screen">
      <PublicNav activePage="Contracts" />

      {/* ── Hero strip ── */}
      <section className="bg-primary py-12 px-8">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-secondary-container text-xs font-bold uppercase tracking-widest mb-2">
                Contract Registry
              </p>
              <h1 className="text-4xl font-black text-white font-headline">
                Public Contracts
              </h1>
              <p className="text-on-primary-container mt-2 text-sm">
                Transparent registry of all awarded government contracts, their status, and delivery progress.
              </p>
            </div>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 bg-secondary-container text-white px-8 py-3 rounded-xl font-bold text-sm uppercase tracking-widest hover:opacity-90 transition-opacity self-start md:self-auto"
            >
              <span className="material-symbols-outlined text-sm">login</span>
              Vendor Portal
            </Link>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
            {stats.map((s) => (
              <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl px-5 py-4 flex items-center gap-4">
                <span className="material-symbols-outlined text-secondary-container text-2xl">{s.icon}</span>
                <div>
                  <p className="text-2xl font-black text-white font-headline">{s.value}</p>
                  <p className="text-[11px] text-on-primary-container uppercase tracking-wider">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Content ── */}
      <main className="max-w-[1920px] mx-auto px-8 py-10 space-y-8">

        {/* Filters + Search */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {statusFilters.map((f, i) => (
              <button
                key={f}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-colors ${
                  i === 0
                    ? "bg-primary text-white"
                    : "bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-surface-container-low px-4 py-2 rounded-xl">
              <span className="material-symbols-outlined text-outline text-sm">search</span>
              <input
                type="text"
                placeholder="Search by ID, ministry or vendor..."
                className="bg-transparent border-none text-sm outline-none ml-2 w-56 placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Contract cards */}
        <div className="space-y-5">
          {contracts.map((c) => (
            <div key={c.id} className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all group">
              <div className="p-6 space-y-4">
                {/* Top row */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-tighter ${c.statusColor}`}>
                        {c.status}
                      </span>
                      <span className="text-[10px] font-mono text-on-surface-variant">{c.id}</span>
                      <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">{c.category}</span>
                    </div>
                    <h3 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors font-headline">
                      {c.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-[11px] text-on-surface-variant">
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">account_balance</span>
                        {c.ministry}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">storefront</span>
                        {c.vendor}
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">link</span>
                        Tender {c.tender}
                      </span>
                    </div>
                  </div>

                  {/* Value + dates */}
                  <div className="grid grid-cols-3 gap-6 flex-shrink-0">
                    <div>
                      <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Contract Value</p>
                      <p className="text-xl font-black text-primary font-headline">{c.value}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Start Date</p>
                      <p className="text-sm font-bold text-on-surface">{c.startDate}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">End Date</p>
                      <p className="text-sm font-bold text-on-surface">{c.endDate}</p>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                      Delivery Progress
                    </span>
                    <span className="text-[11px] font-black text-primary font-headline">{c.progress}%</span>
                  </div>
                  <div className="h-2 bg-surface-container-high rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        c.progress === 100 ? "bg-tertiary-fixed-dim" : "bg-primary"
                      }`}
                      style={{ width: `${c.progress}%` }}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 flex flex-wrap gap-3">
                  <button className="text-[10px] font-bold text-white bg-primary px-5 py-2 rounded-lg uppercase tracking-widest hover:bg-primary-container transition-colors">
                    View Contract
                  </button>
                  <button className="text-[10px] font-bold text-primary border border-primary/20 px-5 py-2 rounded-lg uppercase tracking-widest hover:bg-primary/5 transition-colors">
                    Download PDF
                  </button>
                  <button className="text-[10px] font-bold text-on-surface-variant px-5 py-2 rounded-lg uppercase tracking-widest hover:bg-surface-container-low transition-colors">
                    Audit Trail
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 pt-4">
          <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-lowest hover:bg-surface-container-low transition-colors">
            <span className="material-symbols-outlined text-on-surface-variant text-sm">chevron_left</span>
          </button>
          {[1, 2, 3, "...", 24].map((p, i) => (
            <button
              key={i}
              className={`w-10 h-10 flex items-center justify-center rounded-xl text-sm font-bold transition-colors ${
                p === 1 ? "bg-primary text-white" : "bg-surface-container-lowest text-on-surface hover:bg-surface-container-low"
              }`}
            >
              {p}
            </button>
          ))}
          <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-lowest hover:bg-surface-container-low transition-colors">
            <span className="material-symbols-outlined text-on-surface-variant text-sm">chevron_right</span>
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-surface-container-low py-8 px-8">
        <div className="max-w-[1920px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-on-surface-variant/60 uppercase tracking-widest">
            © 2025 GovSeller · Contract data published under RTI Act 2005
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Support", "RTI Portal"].map((link) => (
              <a key={link} href="#" className="text-[10px] text-on-surface-variant/60 hover:text-primary uppercase tracking-widest transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
