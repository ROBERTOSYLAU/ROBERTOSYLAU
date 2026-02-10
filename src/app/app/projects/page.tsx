import { AppShell } from "@/components/AppShell";
import Link from "next/link";

const demo = [
  { id: "cliente-alpha", client: "Cliente Alpha", status: "Em criação", updated: "Hoje", members: 3 },
  { id: "casa-bv", client: "Casa BV", status: "Aprovação 1", updated: "Ontem", members: 2 },
  { id: "fachada-norte", client: "Fachada Norte", status: "Render", updated: "3 dias", members: 4 },
];

export default function Projects() {
  return (
    <AppShell title="Projetos">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-2xl font-semibold tracking-tight">Projetos</div>
          <div className="text-sm text-black/60">Organizados por cliente, equipe e etapa.</div>
        </div>
        <button className="rounded-xl2 border border-line bg-white px-3 py-2 text-sm font-medium hover:bg-black/5">
          Novo projeto
        </button>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {demo.map((p) => (
          <Link key={p.id} href={`/app/projects/${p.id}`} className="rounded-xl2 border border-line p-4 hover:bg-black/5">
            <div className="flex items-start justify-between">
              <div className="text-sm font-semibold">{p.client}</div>
              <div className="text-xs rounded-full border border-line px-2 py-1 text-black/60">{p.status}</div>
            </div>
            <div className="mt-2 text-sm text-black/60">Última atualização: {p.updated}</div>
            <div className="mt-3 text-xs text-black/50">Membros: {p.members}</div>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
