"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";

export default function AboutPage() {
  return (
    <main>
      <section className="py-14 sm:py-16">
        <Container>
          <FadeIn>
            <header className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-200">
                About ExpenseDesk
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Built for finance teams that need clarity, not chaos.
              </h1>
              <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
                ExpenseDesk was created for companies that have outgrown email approvals
                and spreadsheet reporting, but still want a tool that feels modern, fast,
                and trustworthy.
              </p>
            </header>
          </FadeIn>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr,0.6fr] lg:items-start">
            <FadeIn delay={0.05}>
              <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(2,6,23,0.55)] backdrop-blur">
                <p className="text-sm leading-7 text-slate-200">
                  Traditional expense tools make it hard to answer simple questions:{" "}
                  <span className="font-semibold text-white">
                    What are we spending right now? Which teams are off budget? Which
                    expenses are pending approval?
                  </span>{" "}
                  Data is delayed, fragmented, and often locked away in spreadsheets.
                </p>
                <p className="text-sm leading-7 text-slate-200">
                  ExpenseDesk connects employees, managers, and finance teams in a single
                  workflow. Every reimbursement and receipt upload flows into a live
                  dashboard, giving you the visibility needed to make decisions with
                  confidence.
                </p>
                <p className="text-sm leading-7 text-slate-200">
                  We believe finance software should feel as polished as customer-facing
                  tools. That’s why ExpenseDesk focuses on clean design, clear language,
                  and fast interfaces that teams actually want to use.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(2,6,23,0.55)] backdrop-blur">
                <p className="text-sm font-semibold text-white">
                  What ExpenseDesk helps you do
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-200">
                  <li>Structured submissions that enforce policy</li>
                  <li>A clear manager approval queue</li>
                  <li>Real-time spend visibility for finance</li>
                  <li>Cleaner exports for reporting and close</li>
                </ul>
                <div className="mt-6">
                  <Link
                    href="/pricing"
                    className="inline-flex w-full items-center justify-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm shadow-white/10 transition hover:bg-slate-100"
                  >
                    See pricing
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>
    </main>
  );
}

