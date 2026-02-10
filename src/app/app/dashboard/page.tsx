import { AppShell } from "@/components/AppShell";
import Link from "next/link";

export default function Dashboard() {
  return (
    <AppShell title="Dashboard">
      <div className="space-y-4">
        <div className="text-2xl font-semibold tracking-tight">Projetos</div>
        <div className="text-sm text-black/60">
          Visão rápida do seu fluxo: ideia → planta → 3D/fachada → render → aprovações → executivo.
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl2 border border-line p-4">
            <div className="text-sm font-semibold">Criar novo projeto</div>
            <div className="mt-1 text-sm text-black/60">Cliente, equipe e etapas.</div>
            <div className="mt-3">
              <Link className="underline underline-offset-4 text-sm" href="/app/projects">Ir para Projetos</Link>
            </div>
          </div>
          <div className="rounded-xl2 border border-line p-4">
            <div className="text-sm font-semibold">Conectar IA (BYOK)</div>
            <div className="mt-1 text-sm text-black/60">Você mantém controle do consumo.</div>
            <div className="mt-3">
              <Link className="underline underline-offset-4 text-sm" href="/app/connect-ai">Configurar</Link>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
