"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/components/utils/cn";

type Variant = "primary" | "secondary" | "ghost";

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = CommonProps &
  Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "onAnimationStart" | "onDrag" | "onDragEnd" | "onDragStart"
  >;

type LinkButtonProps = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

function styles(variant: Variant) {
  switch (variant) {
    case "secondary":
      return "bg-white text-slate-950 ring-1 ring-white/10 hover:bg-slate-100";
    case "ghost":
      return "bg-transparent text-slate-200 hover:bg-white/5 ring-1 ring-white/10";
    case "primary":
    default:
      return "bg-white text-slate-950 hover:bg-slate-100 shadow-sm shadow-white/10";
  }
}

export function Button(props: ButtonProps | LinkButtonProps) {
  if ("href" in props) {
    const variant = props.variant ?? "primary";
    const base =
      "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/40";
    const className = cn(base, styles(variant), props.className);

    const { href, children, ...anchorProps } = props;
    return (
      <Link href={href} className={className} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const { variant: variantProp, className: classNameProp, ...rest } = props;
  const variant = variantProp ?? "primary";
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/40";
  const className = cn(base, styles(variant), classNameProp);

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={className}
      {...rest}
    />
  );
}

