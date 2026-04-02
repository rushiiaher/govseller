import PublicNav from "@/components/layout/PublicNav";
import Link from "next/link";

const filters = ["All", "Active", "Evaluation", "Closed", "Awarded"];

const bids = [
  {
    id: "TR-99421",
    ministry: "Ministry of Health",
    category: "Medical / Infrastructure",
    title: "Emergency Ventilator Cluster — 500 Units Pan India",
    value: "$1,250,000",
    deadline: "Jan 28, 2025",
    totalBids: 14,
    l1Bid: "$1,186,000",
    status: "Active",
    statusColor: "bg-tertiary-fixed text-on-tertiary-fixed",
    borderColor: "border-secondary-container",
  },
  {
    id: "TR-88120",
    ministry: "Ministry of Defence",
    category: "Fleet / Logistics",
    title: "Emergency Fleet Vehicle Acquisition — 15 Medical Units",
    value: "$1,850,000",
    deadline: "Jan 14, 2025",
    totalBids: 6,
    l1Bid: "$1,740,000",
    status: "Evaluation",
    statusColor: "bg-secondary-fixed text-on-secondary-fixed",
    borderColor: "border-outline-variant/30",
  },
  {
    id: "TR-77081",
    ministry: "Ministry of Transport",
    category: "IT / Infrastructure",
    title: "State-Wide Broadband Infrastructure — 14 Districts",
    value: "$6,200,000",
    deadline: "Feb 9, 2025",
    totalBids: 21,
    l1Bid: "$5,890,000",
    status: "Active",
    statusColor: "bg-tertiary-fixed text-on-tertiary-fixed",
    borderColor: "border-secondary-container",
  },
  {
    id: "TR-66045",
    ministry: "Ministry of IT",
    category: "IT / Cybersecurity",
    title: "State-Wide Firewall Consolidation & SOC Setup",
    value: "$2,450,000",
    deadline: "Jan 05, 2025",
    totalBids: 9,
    l1Bid: "$2,280,000",
    status: "Awarded",
    statusColor: "bg-surface-container-high text-on-surface-variant",
    borderColor: "border-outline-variant/10",
  },
  {
    id: "TR-55901",
    ministry: "Ministry of Urban Dev.",
    category: "Construction / Civil",
    title: "Smart City Street Lighting Modernization — Phase II",
    value: "$3,100,000",
    deadline: "Feb 20, 2025",
    totalBids: 7,
    l1Bid: "TBD",
    status: "Active",
    statusColor: "bg-tertiary-fixed text-on-tertiary-fixed",
    borderColor: "border-secondary-container",
  },
  {
    id: "TR-44821",
    ministry: "Ministry of Commerce",
    category: "Office / Services",
    title: "Central Secretariat Facility Management Services",
    value: "$840,000",
    deadline: "Jan 31, 2025",
    totalBids: 18,
    l1Bid: "$798,000",
    status: "Evaluation",
    statusColor: "bg-secondary-fixed text-on-secondary-fixed",
    borderColor: "border-outline-variant/30",
  },
];

const quickStats = [
  { label: "Live Tenders", value: "1,402", icon: "gavel" },
  { label: "Bids Submitted Today", value: "284", icon: "how_to_vote" },
  { label: "Avg. Bids per Tender", value: "11.4", icon: "bar_chart" },
  { label: "Closing This Week", value: "38", icon: "schedule" },
];

export default function BidsPage() {
  return (
    <div className="bg-surface text-on-background min-h-screen">
      <PublicNav activePage="Bids" />

      {/* ── Hero strip ── */}
      <section className="bg-primary py-12 px-8">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-secondary-container text-xs font-bold uppercase tracking-widest mb-2">
                Live Procurement Activity
              </p>
              <h1 className="text-4xl font-black text-white font-headline">
                Active Bids & Tenders
              </h1>
              <p className="text-on-primary-container mt-2 text-sm">
                All open government procurement opportunities across departments and sectors.
              </p>
            </div>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 bg-secondary-container text-white px-8 py-3 rounded-xl font-bold text-sm uppercase tracking-widest hover:opacity-90 transition-opacity self-start md:self-auto"
            >
              <span className="material-symbols-outlined text-sm">how_to_vote</span>
              Submit a Bid
            </Link>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
            {quickStats.map((s) => (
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

        {/* Filters + Sort */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {filters.map((f, i) => (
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
            <select className="bg-surface-container-low border-none rounded-xl px-4 py-2 text-sm text-on-surface focus:ring-2 focus:ring-primary outline-none">
              <option>Sort: Deadline (Soonest)</option>
              <option>Sort: Value (Highest)</option>
              <option>Sort: Most Bids</option>
              <option>Sort: Newest</option>
            </select>
          </div>
        </div>

        {/* Bid listing */}
        <div className="space-y-4">
          {bids.map((bid) => (
            <div
              key={bid.id}
              className={`bg-surface-container-lowest rounded-xl p-6 border-l-4 ${bid.borderColor} hover:shadow-xl hover:shadow-primary/5 transition-all group`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                {/* Left */}
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-tighter ${bid.statusColor}`}>
                      {bid.status}
                    </span>
                    <span className="text-[10px] font-mono text-on-surface-variant">REF: {bid.id}</span>
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">
                      {bid.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-on-surface group-hover:text-primary transition-colors font-headline">
                    {bid.title}
                  </h3>
                  <p className="text-xs text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">account_balance</span>
                    {bid.ministry}
                  </p>
                </div>

                {/* Meta grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 flex-shrink-0">
                  <div>
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Budget</p>
                    <p className="text-base font-black text-primary font-headline">{bid.value}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">L1 Bid</p>
                    <p className="text-base font-black text-on-tertiary-fixed-variant font-headline">{bid.l1Bid}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Total Bids</p>
                    <p className="text-base font-black text-on-surface font-headline">{bid.totalBids}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Deadline</p>
                    <p className="text-sm font-bold text-on-surface">{bid.deadline}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-5 pt-4 border-t border-outline-variant/10 flex flex-wrap items-center gap-3">
                <Link
                  href="/login"
                  className="text-[10px] font-bold text-white bg-primary px-5 py-2 rounded-lg uppercase tracking-widest hover:bg-primary-container transition-colors"
                >
                  View Bid Details
                </Link>
                <button className="text-[10px] font-bold text-primary border border-primary/20 px-5 py-2 rounded-lg uppercase tracking-widest hover:bg-primary/5 transition-colors">
                  Download Tender Doc
                </button>
                <button className="text-[10px] font-bold text-on-surface-variant px-5 py-2 rounded-lg uppercase tracking-widest hover:bg-surface-container-low transition-colors">
                  Set Alert
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 pt-4">
          <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-surface-container-lowest hover:bg-surface-container-low transition-colors">
            <span className="material-symbols-outlined text-on-surface-variant text-sm">chevron_left</span>
          </button>
          {[1, 2, 3, "...", 37].map((p, i) => (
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
            © 2025 GovSeller · All bids subject to GFR 2017 & CVC Guidelines
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Support", "Accessibility"].map((link) => (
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
