import { ReactNode } from "react";
import Link from "next/link";

const nav = [
  { href: "/app/dashboard", label: "Dashboard" },
  { href: "/app/projects", label: "Projetos" },
  { href: "/app/styles", label: "Biblioteca de estilos" },
  { href: "/app/history", label: "Histórico" },
  { href: "/app/team", label: "Equipe" },
  { href: "/app/connect-ai", label: "Conectar IA" },
  { href: "/app/settings", label: "Configurações" },
];

export function AppShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <div className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/app/dashboard" className="font-semibold tracking-tight">STELLA LUZ</Link>
          <div className="text-sm text-black/60">{title}</div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-5 py-6 sm:grid-cols-[260px_1fr] sm:px-8">
        <aside className="rounded-xl2 border border-line bg-white p-4">
          <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-black/50">Menu</div>
          <nav className="flex flex-col gap-1">
            {nav.map((i) => (
              <Link
                key={i.href}
                href={i.href}
                className="rounded-xl2 px-3 py-2 text-sm text-graphite hover:bg-black/5"
              >
                {i.label}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="rounded-xl2 border border-line bg-white p-5 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
