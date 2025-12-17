import clsx from "clsx";
import Link from "next/link";
import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "ghost";
  className?: string;
  onClick?: () => void;
};

export function Button({ children, href, variant = "primary", className, onClick }: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200";
  const variants = {
    primary: "bg-charcoal text-white hover:bg-charcoal/90 shadow-soft",
    ghost: "bg-white/70 text-charcoal border border-sand hover:bg-white shadow-sm"
  };

  if (href) {
    return (
      <Link href={href} className={clsx(baseClasses, variants[variant], className)}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={clsx(baseClasses, variants[variant], className)} type="button">
      {children}
    </button>
  );
}

