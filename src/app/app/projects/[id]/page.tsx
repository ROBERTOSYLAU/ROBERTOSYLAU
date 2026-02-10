import { AppShell } from "@/components/AppShell";
import Link from "next/link";

const tabs = [
  ["Ambientes", "ambientes"],
  ["Arquivos", "arquivos"],
  ["Renders", "renders"],
  ["Equipe", "equipe"],
  ["Atividade", "atividade"],
];

export default function Project({ params }: { params: { id: string } }) {
  return (
    <AppShell title="Projeto">
      <div className="space-y-5">
        <div>
          <div className="text-2xl font-semibold tracking-tight">Projeto: {decodeURIComponent(params.id)}</div>
          <div className="text-sm text-black/60">Fluxo: ideia → planta → 3D/fachada → render → aprovações → executivo.</div>
        </div>

        <div className="flex flex-wrap gap-2">
          {tabs.map(([label, slug]) => (
            <Link
              key={slug}
              href={`/app/projects/${params.id}/${slug}`}
              className="rounded-xl2 border border-line bg-white px-3 py-2 text-sm hover:bg-black/5"
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="rounded-xl2 border border-line p-4">
          <div className="text-sm font-semibold">Comece pelo rascunho</div>
          <div className="mt-1 text-sm text-black/60">
            Suba foto/print do rabisco e gere um prompt guiado para modelagem e dimensões (ex.: 10x30, quarto 3x4).
          </div>
          <div className="mt-3">
            <Link className="underline underline-offset-4 text-sm" href={`/app/projects/${params.id}/ambientes`}>
              Abrir Ambientes
            </Link>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
