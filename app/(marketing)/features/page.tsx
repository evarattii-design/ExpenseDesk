"use client";

import Link from "next/link";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";

const features = [
  {
    title: "Expense tracking",
    description:
      "Give employees a structured way to submit spend with clear fields for project, cost center, vendor, and tax details — without spreadsheet drift.",
  },
  {
    title: "Receipt upload",
    description:
      "Snap a photo or drag-and-drop PDFs. Keep a clean audit trail with every receipt tied to the original transaction and approval history.",
  },
  {
    title: "Smart categorization",
    description:
      "Standardize categories and improve GL coding consistency using vendor signals and policy defaults that finance teams can trust.",
  },
  {
    title: "Approval workflows",
    description:
      "Route expenses to the right manager automatically with policy-based routing, reminders, and clear SLAs — no inbox chasing.",
  },
  {
    title: "Reporting dashboard",
    description:
      "Live dashboards show spend by team, project, vendor, and category — giving leaders real visibility instead of month-end surprises.",
  },
  {
    title: "Finance-grade controls",
    description:
      "Permissions, audit trails, and export-ready data make it easy to plug ExpenseDesk into your existing close process and tools.",
  },
] as const;

export default function FeaturesPage() {
  return (
    <main>
      <section className="py-14 sm:py-16">
        <Container>
          <FadeIn>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-200">
                  Features
                </p>
                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Everything you need to control company spend.
                </h1>
                <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
                  ExpenseDesk replaces manual spreadsheets and scattered receipts with a
                  single system for capturing, approving, and analyzing every expense.
                </p>
              </div>

              <Link
                href="/pricing"
                className="inline-flex w-fit items-center justify-center rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-sm shadow-white/10 transition hover:bg-slate-100"
              >
                View pricing
              </Link>
            </div>
          </FadeIn>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, idx) => (
              <FadeIn key={f.title} delay={0.05 + idx * 0.04}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(2,6,23,0.55)] backdrop-blur transition hover:bg-white/7">
                  <h2 className="text-sm font-semibold text-white">
                    {f.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {f.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}

