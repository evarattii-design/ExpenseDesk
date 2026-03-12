"use client";

import { motion } from "framer-motion";
import { cn } from "@/components/utils/cn";

function StatCard({
  label,
  value,
  tone,
  className,
}: {
  label: string;
  value: string;
  tone: "indigo" | "emerald" | "slate";
  className?: string;
}) {
  const toneClasses =
    tone === "indigo"
      ? "border-indigo-500/25 bg-indigo-500/10"
      : tone === "emerald"
        ? "border-emerald-500/25 bg-emerald-500/10"
        : "border-white/10 bg-white/5";

  return (
    <div
      className={cn(
        "rounded-xl border p-4 shadow-[0_18px_60px_rgba(2,6,23,0.55)] backdrop-blur",
        toneClasses,
        className
      )}
    >
      <p className="text-xs font-medium text-slate-300">{label}</p>
      <p className="mt-2 text-lg font-semibold text-slate-100">{value}</p>
    </div>
  );
}

export function DashboardMock({ className }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn(
        "relative rounded-2xl border border-white/10 bg-white/5 shadow-[0_30px_90px_rgba(2,6,23,0.75)] backdrop-blur",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <div className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <div className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="h-2.5 w-40 rounded-full bg-white/10" />
      </div>

      <div className="grid gap-4 p-5 md:grid-cols-[1.15fr,0.85fr]">
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <StatCard label="Spend this month" value="$48,920" tone="indigo" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <StatCard label="Pending approvals" value="17" tone="slate" />
            </motion.div>
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <StatCard label="On-policy rate" value="94%" tone="emerald" />
            </motion.div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-4 shadow-[0_18px_60px_rgba(2,6,23,0.55)] backdrop-blur">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-100">
                Recent expenses
              </p>
              <p className="text-xs font-medium text-emerald-200 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2 py-1">
                Live
              </p>
            </div>

            <div className="mt-3 space-y-2">
              {[
                ["Airline — NYC", "Travel", "$1,284"],
                ["Notion", "SaaS", "$420"],
                ["Client lunch", "Meals", "$96"],
                ["Uber", "Transport", "$38"],
              ].map(([a, b, c], idx) => (
                <motion.div
                  key={a}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.15 + idx * 0.05 }}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-3 py-2"
                >
                  <div>
                    <p className="text-xs font-semibold text-slate-100">{a}</p>
                    <p className="text-[11px] text-slate-300">{b}</p>
                  </div>
                  <p className="text-xs font-semibold text-slate-100">{c}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-white/10 bg-white/5 p-4 shadow-[0_18px_60px_rgba(2,6,23,0.55)] backdrop-blur">
            <p className="text-sm font-semibold text-slate-100">
              Approval queue
            </p>
            <p className="mt-1 text-xs text-slate-300">
              Managers review in one place. Finance gets a clean audit trail.
            </p>
            <div className="mt-3 space-y-2">
              {[
                ["Hotel receipt", "Policy check", "Approve"],
                ["Team offsite", "Needs memo", "Review"],
                ["Software renewal", "Budget OK", "Approve"],
              ].map(([t, s, a]) => (
                <div
                  key={t}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-2"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-slate-100">{t}</p>
                    <span className="text-[10px] font-semibold text-indigo-200 rounded-full bg-indigo-500/10 border border-indigo-500/25 px-2 py-1">
                      {a}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-300">{s}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            animate={{ opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-xl border border-white/10 bg-[linear-gradient(135deg,rgba(99,102,241,0.10),rgba(168,85,247,0.08),rgba(255,255,255,0.04))] p-4 shadow-[0_18px_60px_rgba(2,6,23,0.55)] backdrop-blur"
          >
            <p className="text-sm font-semibold text-slate-100">
              Analytics snapshot
            </p>
            <div className="mt-3 h-20 rounded-lg bg-[linear-gradient(90deg,rgba(99,102,241,0.22),rgba(168,85,247,0.18),rgba(16,185,129,0.14))]" />
            <div className="mt-3 flex items-center justify-between text-xs text-slate-300">
              <span>Spend velocity</span>
              <span className="font-semibold text-emerald-200">+8.2%</span>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

