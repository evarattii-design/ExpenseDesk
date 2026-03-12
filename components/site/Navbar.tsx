"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { signIn, signOut, useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { cn } from "@/components/utils/cn";

const navLinks = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ctaLabel = useMemo(() => {
    if (session) return "Open dashboard";
    return "Get started";
  }, [session]);

  return (
    <motion.header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors",
        scrolled
          ? "border-white/10 bg-slate-950/70 backdrop-blur"
          : "border-transparent bg-transparent"
      )}
      animate={{
        boxShadow: scrolled
          ? "0 10px 30px rgba(2,6,23,0.55)"
          : "0 0 0 rgba(0,0,0,0)",
      }}
      transition={{ duration: 0.2 }}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white text-sm font-black">
            ED
          </span>
          <span className="text-sm font-semibold tracking-tight text-slate-100">
            ExpenseDesk
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  active
                    ? "text-slate-100"
                    : "text-slate-200 hover:text-slate-100"
                )}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {session ? (
            <button
              onClick={() => signOut()}
              className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-white/5 md:inline-flex"
            >
              Log out
            </button>
          ) : (
            <button
              onClick={() => signIn("google")}
              className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-white/5 md:inline-flex"
            >
              Log in
            </button>
          )}

          <Link
            href={session ? "/dashboard" : "/signup"}
            className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm shadow-white/10 transition hover:bg-slate-100"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </motion.header>
  );
}

