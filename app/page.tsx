import Link from "next/link";
import PublicNav from "@/components/layout/PublicNav";

export default function LandingPage() {
  return (
    <div className="bg-background text-on-background antialiased">
      <PublicNav activePage="Marketplace" />

      <main>
        {/* ── Hero ── */}
        <section className="relative flex items-center overflow-hidden py-20">
          <div className="absolute inset-0 bg-primary-container z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
          </div>
          <div className="relative z-10 container mx-auto px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20">
                <span className="material-symbols-outlined text-secondary mr-2 text-sm">verified</span>
                <span className="text-secondary font-bold text-xs tracking-widest uppercase">
                  Official Government Portal
                </span>
              </div>
              <h1 className="text-6xl md:text-7xl font-black text-white leading-[1.1] tracking-tight font-headline">
                The Architecture <br />
                <span className="text-secondary-container">of Modern Commerce</span>
              </h1>
              <p className="text-xl text-on-primary-container max-w-xl leading-relaxed">
                Secure, transparent, and high-efficiency procurement for the government.
                Streamlining the acquisition of essential goods and enterprise services through
                verified digital governance.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href="/login"
                  className="px-8 py-4 bg-gradient-to-r from-secondary to-secondary-container text-white font-bold rounded-xl shadow-lg shadow-secondary/20 hover:scale-105 transition-transform"
                >
                  Register Organization
                </Link>
                <Link
                  href="/login"
                  className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-bold rounded-xl border border-white/20 hover:bg-white/20 transition-all"
                >
                  Partner Login
                </Link>
              </div>
            </div>

            {/* Live market activity card */}
            <div className="hidden lg:block">
              <div className="bg-surface-container-low/20 backdrop-blur-2xl p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-20">
                  <span className="material-symbols-outlined text-white text-9xl">shield_with_heart</span>
                </div>
                <div className="relative z-10 space-y-6">
                  <h3 className="text-white text-2xl font-bold font-headline">Live Market Activity</h3>
                  <div className="space-y-4">
                    {[
                      { ref: "Tender #A94-02", desc: "Medical Supply Infrastructure", amount: "$4.2M", bg: "bg-tertiary-fixed" },
                      { ref: "Contract #B12-88", desc: "Highway Logistics Expansion", amount: "$12.8M", bg: "bg-secondary-fixed" },
                    ].map((item) => (
                      <div
                        key={item.ref}
                        className="bg-white/5 p-4 rounded-xl flex items-center justify-between border border-white/5"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg ${item.bg} flex items-center justify-center`}>
                            <span className="material-symbols-outlined text-primary">gavel</span>
                          </div>
                          <div>
                            <p className="text-white font-bold text-sm">{item.ref}</p>
                            <p className="text-white/60 text-xs">{item.desc}</p>
                          </div>
                        </div>
                        <span className="text-tertiary-fixed font-bold text-sm">{item.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Stats ── */}
        <section className="py-12 bg-surface">
          <div className="container mx-auto px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: "$84.2B", label: "Annual Volume" },
                { value: "12.4K", label: "Verified Vendors" },
                { value: "150+", label: "Departments" },
                { value: "99.9%", label: "Transparency Index" },
              ].map((stat) => (
                <div key={stat.label} className="text-center space-y-2">
                  <p className="text-4xl font-black text-primary font-headline">{stat.value}</p>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── How It Works ── */}
        <section className="py-24 bg-surface-container-low">
          <div className="container mx-auto px-8">
            <div className="flex flex-col md:flex-row gap-16 items-start">
              <div className="md:w-1/3 sticky top-32">
                <h2 className="text-5xl font-black text-primary leading-tight font-headline">
                  Procedural <br />Excellence
                </h2>
                <p className="mt-6 text-on-surface-variant text-lg">
                  Our streamlined four-stage lifecycle ensures every procurement action is
                  auditable, competitive, and efficient.
                </p>
                <div className="mt-10 h-1 w-24 bg-secondary" />
              </div>
              <div className="md:w-2/3 grid gap-8">
                {[
                  {
                    num: "01",
                    title: "Identity Verification",
                    body: "Multi-factor organizational vetting via the GovSeller KYC engine. Every vendor undergoes rigorous background checks to ensure eligibility and fiscal stability.",
                    offset: "",
                  },
                  {
                    num: "02",
                    title: "Smart Tendering",
                    body: "Automated tender matching uses AI to notify vendors of opportunities that align perfectly with their inventory and service profiles.",
                    offset: "translate-x-4 md:translate-x-12",
                  },
                  {
                    num: "03",
                    title: "Dynamic Bidding",
                    body: "Secure, time-locked bidding environment with real-time analytics to ensure the best value for public expenditure.",
                    offset: "",
                  },
                  {
                    num: "04",
                    title: "Contract Execution",
                    body: "Automated smart-contract deployment with milestone-based payment releases tied to verified delivery confirmations.",
                    offset: "translate-x-4 md:translate-x-12",
                  },
                ].map((step) => (
                  <div
                    key={step.num}
                    className={`bg-surface-container-lowest p-10 rounded-2xl shadow-xl shadow-primary/5 flex gap-8 group hover:translate-x-2 transition-transform ${step.offset}`}
                  >
                    <div className="flex-shrink-0 w-16 h-16 bg-primary text-white flex items-center justify-center rounded-2xl text-2xl font-black font-headline">
                      {step.num}
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-2xl font-bold text-primary font-headline">{step.title}</h3>
                      <p className="text-on-surface-variant leading-relaxed">{step.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Procurement Sectors (Bento) ── */}
        <section className="py-24 bg-surface">
          <div className="container mx-auto px-8">
            <div className="mb-16 text-center max-w-2xl mx-auto space-y-4">
              <h2 className="text-4xl font-black text-primary font-headline">Procurement Sectors</h2>
              <p className="text-on-surface-variant">
                Access a comprehensive ecosystem of industrial, technical, and logistical
                categories tailored for state-level requirements.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-[600px]">
              <div className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group bg-primary-container">
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-3xl font-black text-white font-headline">Heavy Industrial</h3>
                  <p className="text-white/80 mt-2">Machinery, Fleet, &amp; Infrastructure</p>
                </div>
              </div>
              {[
                { label: "Healthcare", sub: "" },
                { label: "Digital Assets", sub: "" },
              ].map((cat) => (
                <div key={cat.label} className="relative rounded-3xl overflow-hidden group bg-primary/70">
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6">
                    <h3 className="text-xl font-bold text-white font-headline">{cat.label}</h3>
                  </div>
                </div>
              ))}
              <div className="md:col-span-2 relative rounded-3xl overflow-hidden group bg-primary-container/80">
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-2xl font-bold text-white font-headline">Corporate Services</h3>
                  <p className="text-white/80">Facilities &amp; Human Capital</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Priority Tenders ── */}
        <section className="py-24 bg-surface-container-low/50">
          <div className="container mx-auto px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-4xl font-black text-primary font-headline">Priority Tenders</h2>
                <p className="text-on-surface-variant mt-2">
                  Active high-value opportunities requiring immediate attention.
                </p>
              </div>
              <Link
                href="/marketplace"
                className="text-primary font-bold flex items-center gap-2 hover:underline"
              >
                View All Opportunities{" "}
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  category: "Medical / Infrastructure",
                  title: "Emergency Ventilator Cluster (500 Units)",
                  budget: "$1,250,000",
                  badge: "Active",
                },
                {
                  category: "Transport / Logistics",
                  title: "Urban Transit Fleet Electrification",
                  budget: "$14,800,000",
                  badge: "Active",
                },
                {
                  category: "IT / Cybersecurity",
                  title: "State-Wide Firewall Consolidation",
                  budget: "$2,450,000",
                  badge: "Active",
                },
              ].map((tender) => (
                <div
                  key={tender.title}
                  className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-xl shadow-primary/5 hover:shadow-2xl hover:-translate-y-1 transition-all"
                >
                  <div className="h-48 bg-primary-container/40 relative flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary/30 text-8xl">inventory_2</span>
                    <div className="absolute top-4 right-4 bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full text-xs font-black uppercase">
                      {tender.badge}
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <p className="text-xs font-bold text-secondary uppercase tracking-widest">
                      {tender.category}
                    </p>
                    <h4 className="text-xl font-bold text-primary font-headline">{tender.title}</h4>
                    <div className="flex justify-between items-center py-4 border-y border-outline-variant/10">
                      <span className="text-sm text-slate-500">Target Budget</span>
                      <span className="text-lg font-black text-primary font-headline">{tender.budget}</span>
                    </div>
                    <Link
                      href="/login"
                      className="block w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-container transition-colors text-center"
                    >
                      Apply to Bid
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Transparency mandate ── */}
        <section className="py-24 bg-primary text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
            <span className="material-symbols-outlined text-[40rem] rotate-12">account_balance</span>
          </div>
          <div className="container mx-auto px-8 relative z-10">
            <div className="max-w-3xl space-y-8">
              <h2 className="text-5xl font-black leading-tight font-headline">
                The GovSeller Mandate for Transparency
              </h2>
              <p className="text-xl text-on-primary-container leading-relaxed">
                Public procurement is more than a transaction; it is a promise of accountability
                to the citizenry. GovSeller operates on a distributed ledger
                philosophy, ensuring that every dollar spent is tracked from allocation to delivery.
              </p>
              <div className="grid md:grid-cols-2 gap-8 pt-8">
                {[
                  {
                    icon: "gavel",
                    title: "Anti-Corruption Framework",
                    body: "Automated audit trails and multi-stage approval hierarchies eliminate localized discretion and bias.",
                  },
                  {
                    icon: "monitoring",
                    title: "Real-time Fiscal Oversight",
                    body: "Public dashboards provide immediate insights into spending patterns and contract performance across all sectors.",
                  },
                ].map((item) => (
                  <div key={item.title} className="space-y-4">
                    <div className="w-12 h-12 bg-secondary flex items-center justify-center rounded-xl">
                      <span className="material-symbols-outlined text-white">{item.icon}</span>
                    </div>
                    <h4 className="text-xl font-bold font-headline">{item.title}</h4>
                    <p className="text-on-primary-container/80 text-sm">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="bg-surface-container-low pt-24 pb-12">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
            <div className="col-span-1 space-y-6">
              <span className="text-2xl font-black tracking-tight text-primary uppercase font-headline">
                GovSeller
              </span>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                The central authority for government procurement, facilitating secure and
                transparent trade between public institutions and verified enterprise partners.
              </p>
            </div>
            {[
              {
                heading: "Marketplace",
                links: ["Search All Tenders", "Forward Auctions", "Reverse Tenders", "Category Browse"],
              },
              {
                heading: "Participants",
                links: ["Register Vendor", "KYC Process", "OEM Partners", "Investor Portal"],
              },
              {
                heading: "Governance",
                links: ["Procurement Policy", "Audit Reports", "Dispute Resolution", "Compliance"],
              },
            ].map((col) => (
              <div key={col.heading} className="space-y-6">
                <h5 className="font-black text-primary uppercase tracking-widest text-xs font-headline">
                  {col.heading}
                </h5>
                <ul className="space-y-4 text-on-surface-variant text-sm font-medium">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="hover:text-primary transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[10px] text-on-surface-variant/60 uppercase tracking-widest">
              © 2025 GovSeller. All rights reserved. ISO 27001 | SOC2 Type II
            </p>
            <div className="flex gap-6">
              {["Privacy Charter", "Terms of Trade", "Support Desk"].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-[10px] font-headline font-bold text-on-surface-variant/60 hover:text-primary uppercase tracking-widest transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
