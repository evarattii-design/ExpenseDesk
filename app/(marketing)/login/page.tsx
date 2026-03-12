"use client";

import { signIn } from "next-auth/react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { TitleText } from "@/components/ui/TextStyles";

export default function LoginPage() {
  return (
    <main>
      <section className="py-14 sm:py-16">
        <Container>
          <FadeIn>
            <div className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-white/5 p-8 shadow-[0_24px_80px_rgba(2,6,23,0.65)] backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-indigo-200">
                Login
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                <TitleText>Welcome back to ExpenseDesk</TitleText>
              </h1>
              <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
                Sign in to review approvals, submit expenses, and track real-time spend.
              </p>

              <div className="mt-7">
                <Button onClick={() => signIn("google")} className="w-full">
                  Continue with Google
                </Button>
              </div>

              <p className="mt-4 text-xs text-slate-400">
                ExpenseDesk uses secure OAuth sign-in for a clean audit trail and account
                control.
              </p>
            </div>
          </FadeIn>
        </Container>
      </section>
    </main>
  );
}

