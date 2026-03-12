"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { cn } from "@/components/utils/cn";

type Billing = "monthly" | "yearly";

function PlanCard({
  name,
  description,
  price,
  period,
  highlight,
  bullets,
  cta,
  href,
}: {
  name: string;
  description: string;
  price: string;
  period?: string;
  highlight?: boolean;
  bullets: string[];
  cta: string;
  href: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: highlight ? 1.01 : 1.005 }}
      transition={{ duration: 0.18 }}
      className={cn(
        "relative rounded-2xl border bg-white p-6 shadow-sm shadow-slate-900/5",
        highlight
          ? "border-emerald-200 shadow-[0_0_0_1px_rgba(16,185,129,0.35),0_22px_60px_rgba(15,23,42,0.10)]"
          : "border-slate-200"
      )}
    >
      {highlight && (
        <div className="absolute -top-3 right-6 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
          Most popular
        </div>
      )}
      <p className="text-sm font-semibold text-slate-900">{name}</p>
      <p className="mt-1 text-sm text-slate-600">{description}</p>

      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-semibold tracking-tight text-slate-900">
          {price}
        </span>
        {period && <span className="text-xs text-slate-500">{period}</span>}
      </div>

      <ul className="mt-5 space-y-2 text-sm text-slate-700">
        {bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <Link
        href={href}
        className={cn(
          "mt-6 inline-flex w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition",
          highlight
            ? "bg-emerald-500 text-white hover:bg-emerald-400"
            : "bg-indigo-600 text-white hover:bg-indigo-500"
        )}
      >
        {cta}
      </Link>
    </motion.div>
  );
}

export default function PricingPage() {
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
    <main>
      <section className="py-14 sm:py-16">
        <Container>
          <FadeIn>
            <header className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-200">
                Pricing
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Simple, transparent pricing for every stage.
              </h1>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Start small, then grow into approvals and advanced reporting as your
                company scales. No implementation fees, no hidden charges.
              </p>

              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-1 text-xs text-slate-200 backdrop-blur">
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
            </header>
          </FadeIn>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            <FadeIn delay={0.05}>
              <PlanCard
                name="Starter"
                description="For small teams getting control of spend."
                price={prices.starter}
                period={prices.period}
                bullets={[
                  "Up to 25 active users",
                  "Receipt capture + export",
                  "Basic approvals and policies",
                ]}
                cta="Get started"
                href="/"
              />
            </FadeIn>

            <FadeIn delay={0.1}>
              <PlanCard
                name="Growth"
                description="For scaling companies that need visibility."
                price={prices.growth}
                period={prices.period}
                highlight
                bullets={[
                  "Unlimited users",
                  "Advanced approval workflows",
                  "Real-time dashboards + budget tracking",
                  "Policy controls + audit trails",
                ]}
                cta="Start free trial"
                href="/"
              />
            </FadeIn>

            <FadeIn delay={0.15}>
              <PlanCard
                name="Enterprise"
                description="For complex orgs and finance controls."
                price="Let’s talk"
                bullets={[
                  "Custom policies and hierarchies",
                  "Security review and procurement support",
                  "Dedicated onboarding and support",
                  "Advanced reporting and exports",
                ]}
                cta="Talk to sales"
                href="/about"
              />
            </FadeIn>
          </div>

          <FadeIn delay={0.18} className="mt-10">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(2,6,23,0.55)] backdrop-blur">
              <p className="text-sm font-semibold text-white">
                Feature comparison
              </p>
              <p className="mt-1 text-sm text-slate-300">
                A quick overview of what’s included. (In a production app, this would be
                a full comparison table.)
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  ["Receipt storage", "Starter+"],
                  ["Policy routing", "Growth+"],
                  ["Advanced exports", "Enterprise"],
                ].map(([a, b]) => (
                  <div
                    key={a}
                    className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
                  >
                    <p className="font-semibold text-white">{a}</p>
                    <p className="mt-1 text-xs text-slate-300">{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>
    </main>
  );
}

