import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  type?: "button" | "submit";
  onClick?: () => void;
};

export function Button({ href, children, variant = "primary", type="button", onClick }: Props) {
  const cls =
    variant === "primary"
      ? "inline-flex items-center justify-center rounded-xl2 bg-olive px-4 py-2 text-sm font-medium text-white shadow-sm hover:opacity-95 active:opacity-90"
      : "inline-flex items-center justify-center rounded-xl2 border border-line bg-white px-4 py-2 text-sm font-medium text-graphite hover:bg-black/5 active:bg-black/10";

  if (href) return <Link className={cls} href={href}>{children}</Link>;
  return <button className={cls} type={type} onClick={onClick}>{children}</button>;
}
