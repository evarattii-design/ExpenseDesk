import Link from "next/link";

const footerLinks = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto w-full max-w-6xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white text-sm font-black">
                ED
              </span>
              <span className="text-sm font-semibold tracking-tight text-slate-100">
                ExpenseDesk
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-200">
              Modern expense management for teams that want faster approvals, cleaner
              books, and real-time visibility into company spend.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Product
              </p>
              <ul className="space-y-2 text-sm">
                {footerLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-slate-200 hover:text-slate-100 transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Trust
              </p>
              <ul className="space-y-2 text-sm text-slate-200">
                <li>Audit-friendly workflows</li>
                <li>Policy-based approvals</li>
                <li>Export-ready reporting</li>
              </ul>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Contact
              </p>
              <ul className="space-y-2 text-sm">
                <li className="text-slate-200">Sales: sales@expensedesk.io</li>
                <li className="text-slate-200">Support: help@expensedesk.io</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-400/90 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ExpenseDesk. All rights reserved.</p>
          <p>Built for modern finance teams.</p>
        </div>
      </div>
    </footer>
  );
}

