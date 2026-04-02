import Link from "next/link";

interface PublicNavProps {
  activePage?: string;
}

const navLinks = [
  { label: "Marketplace", href: "/marketplace" },
  { label: "Bids", href: "/bids" },
  { label: "Contracts", href: "/contracts" },
  { label: "Analytics", href: "/analytics" },
];

export default function PublicNav({ activePage }: PublicNavProps) {
  return (
    <header className="bg-surface backdrop-blur-md opacity-95 flex justify-between items-center px-8 py-4 w-full max-w-[1920px] mx-auto top-0 sticky z-50 shadow-xl shadow-primary/5">
      {/* Brand */}
      <div className="flex items-center gap-8">
        <Link
          href="/"
          className="text-2xl font-black tracking-tight text-primary uppercase font-headline"
        >
          GovSeller
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={
                activePage === link.label
                  ? "text-primary font-bold border-b-2 border-secondary pb-1 font-body"
                  : "text-slate-500 hover:text-primary font-body font-medium transition-colors"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Right: search + search bar + CTA */}
      <div className="flex items-center gap-4">
        <div className="hidden lg:flex items-center bg-surface-container-low px-4 py-2 rounded-xl border border-outline-variant/10">
          <span className="material-symbols-outlined text-primary text-xl">search</span>
          <input
            type="text"
            placeholder="Search tenders or suppliers..."
            className="bg-transparent border-none focus:ring-0 text-sm w-64 text-on-surface outline-none ml-2"
          />
        </div>
        <button className="p-2 hover:bg-surface-container-high/50 transition-colors rounded-full">
          <span className="material-symbols-outlined text-primary">notifications</span>
        </button>
        <Link
          href="/login"
          className="bg-primary text-white px-6 py-2 rounded-xl font-headline font-bold text-sm hover:bg-primary-container transition-colors"
        >
          Portal Access
        </Link>
      </div>
    </header>
  );
}
