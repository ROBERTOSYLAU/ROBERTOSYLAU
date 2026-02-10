import { AppShell } from "@/components/AppShell";

export default function Render() {
  return (
    <AppShell title="Renderização">
      <div className="space-y-6">
        <div>
          <div className="text-2xl font-semibold tracking-tight">Gerar render</div>
          <div className="text-sm text-black/60">Seleção guiada (sem prompt): ambiente, estilo, luz, intensidade e qualidade.</div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl2 border border-line p-4">
            <div className="text-sm font-semibold">Upload</div>
            <div className="mt-1 text-sm text-black/60">Drag & drop do print/foto.</div>
            <div className="mt-3 rounded-xl2 border border-dashed border-line p-6 text-center text-sm text-black/50">
              Solte aqui
            </div>
          </div>

          <div className="rounded-xl2 border border-line p-4 space-y-3">
            <div className="text-sm font-semibold">Configuração</div>
            <select className="w-full rounded-xl2 border border-line px-3 py-2 text-sm">
              <option>Ambiente</option>
              <option>Sala</option>
              <option>Cozinha</option>
              <option>Banheiro</option>
              <option>Quarto</option>
              <option>Fachada</option>
              <option>Área Externa</option>
            </select>
            <select className="w-full rounded-xl2 border border-line px-3 py-2 text-sm">
              <option>Estilo</option>
              <option>Contemporâneo</option>
              <option>Minimalista</option>
              <option>Industrial</option>
              <option>Clássico</option>
            </select>
            <div className="grid grid-cols-2 gap-2">
              <select className="w-full rounded-xl2 border border-line px-3 py-2 text-sm">
                <option>Iluminação</option>
                <option>Dia</option>
                <option>Noite</option>
              </select>
              <select className="w-full rounded-xl2 border border-line px-3 py-2 text-sm">
                <option>Qualidade</option>
                <option>Padrão</option>
                <option>Alta</option>
              </select>
            </div>
            <button className="w-full rounded-xl2 bg-olive px-4 py-2 text-sm font-medium text-white hover:opacity-95">
              Gerar render
            </button>
          </div>
        </div>

        <div className="rounded-xl2 border border-line p-4">
          <div className="text-sm font-semibold">Resultados</div>
          <div className="mt-1 text-sm text-black/60">Preview, antes/depois, versionamento (v1, v2, v3), autor e data.</div>
        </div>
      </div>
    </AppShell>
  );
}
