"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { signIn, useSession } from "next-auth/react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";
import { DashboardMock } from "@/components/sections/DashboardMock";
import { cn } from "@/components/utils/cn";
import { TitleText } from "@/components/ui/TextStyles";

type Billing = "monthly" | "yearly";

function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-200">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">
        <TitleText>{title}</TitleText>
      </h2>
      <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
        {description}
      </p>
    </div>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_12px_40px_rgba(2,6,23,0.55)] backdrop-blur transition hover:bg-white/7">
      <p className="text-sm font-semibold text-slate-100">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-300">{description}</p>
    </div>
  );
}

function HowStep({
  step,
  title,
  description,
}: {
  step: string;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_12px_40px_rgba(2,6,23,0.55)] backdrop-blur">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-sm font-black text-white">
          {step}
        </span>
        <p className="text-sm font-semibold text-slate-100">{title}</p>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-300">{description}</p>
    </div>
  );
}

function PricingCard({
  plan,
  price,
  period,
  highlight,
  bullets,
  cta,
  onClick,
}: {
  plan: string;
  price: string;
  period?: string;
  highlight?: boolean;
  bullets: string[];
  cta: string;
  onClick?: () => void;
}) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.18 }}
      className={cn(
        "relative rounded-2xl border p-6 backdrop-blur shadow-[0_18px_60px_rgba(2,6,23,0.65)]",
        highlight
          ? "border-emerald-400/50 bg-emerald-500/10 shadow-[0_0_0_1px_rgba(16,185,129,0.35),0_22px_60px_rgba(2,6,23,0.55)]"
          : "border-white/10 bg-white/5"
      )}
    >
      {highlight && (
        <div className="absolute -top-3 right-6 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-200">
          Most popular
        </div>
      )}

      <p className="text-sm font-semibold text-white">{plan}</p>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-3xl font-semibold tracking-tight text-white">
          {price}
        </span>
        {period && <span className="text-xs text-slate-300">{period}</span>}
      </div>

      <ul className="mt-4 space-y-2 text-sm text-slate-300">
        {bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        onClick={onClick}
        className={cn(
          "mt-6 w-full rounded-xl px-4 py-2.5 text-sm font-semibold transition",
          highlight
            ? "bg-emerald-500 text-white hover:bg-emerald-400"
            : "bg-white text-slate-950 hover:bg-slate-100"
        )}
      >
        {cta}
      </motion.button>
    </motion.div>
  );
}

export default function MarketingHome() {
  const { data: session } = useSession();
  const [billing, setBilling] = useState<Billing>("monthly");

  const prices = useMemo(() => {
    const yearlyFactor = 10; // “2 months free” style
    const f = billing === "monthly" ? 1 : yearlyFactor;
    const period = billing === "monthly" ? "/month" : "/year";
    return {
      period,
      starter: `$${39 * f}`,
      growth: `$${99 * f}`,
    };
  }, [billing]);

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-240px] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.28),rgba(2,6,23,0)_60%)] blur-2xl" />
        <div className="absolute right-[-220px] top-[260px] h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.25),rgba(2,6,23,0)_60%)] blur-2xl" />
      </div>

      {/* Hero */}
      <section className="pt-12 sm:pt-16">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="mx-auto mb-8 flex max-w-3xl items-center justify-between gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-slate-200 shadow-[0_18px_60px_rgba(2,6,23,0.55)] backdrop-blur"
          >
            <span className="truncate">
              New: Real-time dashboards give finance teams live, accurate visibility
              into company spend.
            </span>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.99 }}>
              <Link
                href={session ? "/dashboard" : "/pricing"}
                className="whitespace-nowrap rounded-full bg-white px-3 py-1 font-semibold text-slate-950 hover:bg-slate-100 transition"
              >
                View live dashboard
              </Link>
            </motion.div>
          </motion.div>

          <FadeIn>
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-200">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                Modern expense management for growing teams
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                <TitleText>
                  Bring every business expense into one live dashboard.
                </TitleText>
              </h1>
              <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">
                ExpenseDesk centralizes submissions, receipts, approvals, and reporting
                into one structured workflow — so teams move faster and finance always
                has a single source of truth.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                {session ? (
                  <Button href="/dashboard" className="w-full sm:w-auto">
                    Open dashboard
                  </Button>
                ) : (
                  <Button
                    onClick={() => signIn("google")}
                    className="w-full sm:w-auto"
                  >
                    Get started
                  </Button>
                )}
                <Button
                  href="/pricing"
                  variant="ghost"
                  className="w-full sm:w-auto"
                >
                  View pricing
                </Button>
              </div>

              <div className="mt-5 text-xs text-slate-400">
                Trusted tone. Clear controls. Built for teams who care about clean
                books.
              </div>
            </div>
          </FadeIn>

          <div className="mt-10 sm:mt-12">
            <DashboardMock />
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-20">
        <Container>
          <FadeIn>
            <SectionHeader
              eyebrow="How it works"
              title="A clean workflow from submission to reporting."
              description="Replace manual tracking with a structured system that employees actually use, managers can trust, and finance can audit."
              align="center"
            />
          </FadeIn>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <FadeIn delay={0.05}>
              <HowStep
                step="1"
                title="Submit expense"
                description="Employees submit expenses with required fields, policy prompts, and receipt uploads."
              />
            </FadeIn>
            <FadeIn delay={0.1}>
              <HowStep
                step="2"
                title="Manager approval"
                description="Managers review a focused queue with context, policy checks, and clear actions."
              />
            </FadeIn>
            <FadeIn delay={0.15}>
              <HowStep
                step="3"
                title="Real-time tracking"
                description="Dashboards update as expenses move through the workflow — no month-end surprises."
              />
            </FadeIn>
            <FadeIn delay={0.2}>
              <HowStep
                step="4"
                title="Financial reporting"
                description="Track spend by team, project, vendor, and category with export-ready data."
              />
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section id="features" className="py-16 sm:py-20">
        <Container>
          <FadeIn>
            <SectionHeader
              eyebrow="Features"
              title="Everything teams need to control company spend."
              description="A modern system for capturing expenses, enforcing policy, and giving finance leaders a clear, real-time view of spend."
              align="center"
            />
          </FadeIn>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <FadeIn delay={0.05}>
              <FeatureCard
                title="Expense tracking"
                description="Structured submissions across travel, meals, SaaS, and more — with clean fields for project and cost center."
              />
            </FadeIn>
            <FadeIn delay={0.1}>
              <FeatureCard
                title="Receipt upload"
                description="Drag-and-drop PDFs or mobile captures. Keep a complete audit trail tied to each transaction."
              />
            </FadeIn>
            <FadeIn delay={0.15}>
              <FeatureCard
                title="Smart categorization"
                description="Standardize categories and improve coding consistency using vendor signals and policy defaults."
              />
            </FadeIn>
            <FadeIn delay={0.2}>
              <FeatureCard
                title="Approval workflows"
                description="Policy-based routing and reminders keep approvals moving — without Slack threads or inbox chasing."
              />
            </FadeIn>
            <FadeIn delay={0.25}>
              <FeatureCard
                title="Reporting dashboard"
                description="Monitor spend by team, project, and vendor. Identify budget risk early with real-time visibility."
              />
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(99,102,241,0.16),rgba(168,85,247,0.10))] p-6 shadow-[0_18px_60px_rgba(2,6,23,0.55)] backdrop-blur">
                <p className="text-sm font-semibold text-white">
                  Finance-grade clarity
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Replace manual tracking with consistent data, clearer approvals, and
                  less rework at month-end.
                </p>
                <div className="mt-4">
                  <Link
                    href="/features"
                    className="text-sm font-semibold text-indigo-200 hover:text-white"
                  >
                    Explore all features →
                  </Link>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Dashboard preview */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr,1.05fr]">
            <FadeIn>
              <SectionHeader
                eyebrow="Dashboard preview"
                title="Live, structured visibility — without spreadsheet drift."
                description="ExpenseDesk gives finance teams real-time answers: what’s pending, who’s off-policy, and where the budget is moving — all from one dashboard."
              />
              <div className="mt-6 flex flex-wrap gap-2 text-xs text-slate-600">
                {[
                  "Audit trails",
                  "Policy checks",
                  "Team & project views",
                  "Export-ready data",
                ].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <DashboardMock />
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16 sm:py-20">
        <Container>
          <FadeIn>
            <SectionHeader
              eyebrow="Pricing"
              title="Simple plans that scale with your team."
              description="Start with structured submissions. Grow into advanced workflows and real-time reporting as your organization scales."
              align="center"
            />
          </FadeIn>

          <FadeIn delay={0.08} className="mt-8 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-200 backdrop-blur">
              <button
                onClick={() => setBilling("monthly")}
                className={cn(
                  "rounded-full px-3 py-1 font-semibold transition",
                  billing === "monthly"
                    ? "bg-white text-slate-950"
                    : "text-slate-200 hover:bg-white/5"
                )}
              >
                Monthly
              </button>
              <button
                onClick={() => setBilling("yearly")}
                className={cn(
                  "rounded-full px-3 py-1 font-semibold transition",
                  billing === "yearly"
                    ? "bg-white text-slate-950"
                    : "text-slate-200 hover:bg-white/5"
                )}
              >
                Yearly{" "}
                <span className="ml-1 text-emerald-300">save ~2 months</span>
              </button>
            </div>
          </FadeIn>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <FadeIn delay={0.05}>
              <PricingCard
                plan="Starter"
                price={prices.starter}
                period={prices.period}
                bullets={[
                  "Up to 25 active users",
                  "Expense capture + receipts",
                  "Basic approvals and exports",
                ]}
                cta="Start with Starter"
                onClick={() => (session ? undefined : signIn("google"))}
              />
            </FadeIn>

            <FadeIn delay={0.1}>
              <PricingCard
                plan="Growth"
                price={prices.growth}
                period={prices.period}
                highlight
                bullets={[
                  "Unlimited users",
                  "Advanced approval workflows",
                  "Real-time dashboards + budget tracking",
                  "Policy controls + audit trails",
                ]}
                cta={session ? "Open dashboard" : "Start free trial"}
                onClick={() => (session ? undefined : signIn("google"))}
              />
            </FadeIn>

            <FadeIn delay={0.15}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.18 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(2,6,23,0.65)] backdrop-blur"
              >
                <p className="text-sm font-semibold text-slate-100">Enterprise</p>
                <div className="mt-3 text-3xl font-semibold tracking-tight text-slate-100">
                  Let’s talk
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  For finance teams with complex structures, controls, and reporting
                  requirements.
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {[
                    "Custom policies and hierarchies",
                    "Security review and procurement support",
                    "Dedicated onboarding and support",
                  ].map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <Button href="/about" variant="secondary" className="mt-6 w-full">
                  Talk to sales
                </Button>
              </motion.div>
            </FadeIn>
          </div>

          <div className="mt-8 text-center text-xs text-slate-400">
            Looking for a detailed feature comparison?{" "}
            <Link href="/pricing" className="font-semibold text-indigo-200">
              See full pricing →
            </Link>
          </div>
        </Container>
      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20">
        <Container>
          <FadeIn>
            <SectionHeader
              eyebrow="Testimonials"
              title="Built for teams who want fewer surprises."
              description="ExpenseDesk is designed to reduce manual tracking and give finance leaders real confidence in the numbers."
              align="center"
            />
          </FadeIn>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                quote:
                  "We finally have a live view of spend by team and vendor. Approvals are clean, and month-end is faster.",
                name: "Head of Finance",
                company: "Series B SaaS",
              },
              {
                quote:
                  "Receipts don’t get lost, policy exceptions are obvious, and managers love the focused approval queue.",
                name: "Finance Ops Lead",
                company: "Marketplace",
              },
              {
                quote:
                  "ExpenseDesk replaced three spreadsheets and a messy inbox. It feels premium and trustworthy — exactly what finance needs.",
                name: "Controller",
                company: "Fintech",
              },
            ].map((t, idx) => (
              <FadeIn key={t.name} delay={0.05 + idx * 0.06}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(2,6,23,0.55)] backdrop-blur">
                  <p className="text-sm leading-7 text-slate-200">“{t.quote}”</p>
                  <div className="mt-4 text-xs text-slate-400">
                    <span className="font-semibold text-white">{t.name}</span>{" "}
                    · {t.company}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="py-16 sm:py-20">
        <Container>
          <FadeIn>
            <div className="rounded-3xl border border-white/10 bg-[linear-gradient(135deg,rgba(99,102,241,0.18),rgba(168,85,247,0.12),rgba(16,185,129,0.08))] p-8 sm:p-10 shadow-[0_24px_80px_rgba(2,6,23,0.65)] backdrop-blur">
              <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-200">
                    Get started
                  </p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    Replace manual tracking with real-time clarity.
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-slate-200 sm:text-base">
                    ExpenseDesk helps employees submit faster, managers approve with
                    confidence, and finance teams track spend in real time — without
                    spreadsheet drift.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  {session ? (
                    <Button href="/dashboard" className="w-full">
                      Open dashboard
                    </Button>
                  ) : (
                    <Button onClick={() => signIn("google")} className="w-full">
                      Create your workspace
                    </Button>
                  )}
                  <Button href="/features" variant="secondary" className="w-full">
                    Explore features
                  </Button>
                </div>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </main>
  );
}

