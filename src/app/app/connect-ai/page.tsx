import { AppShell } from "@/components/AppShell";

export default function ConnectAI() {
  return (
    <AppShell title="Conectar IA">
      <div className="space-y-4">
        <div className="text-2xl font-semibold tracking-tight">BYOK — Conectar IA</div>
        <div className="text-sm text-black/60">
          Sem senha. Você conecta sua conta via chave/API token e mantém controle do seu consumo.
        </div>

        <div className="rounded-xl2 border border-line p-4 space-y-3">
          <div className="text-sm font-semibold">Provedor</div>
          <select className="w-full rounded-xl2 border border-line px-3 py-2 text-sm">
            <option>Selecione</option>
            <option>OpenAI</option>
            <option>Anthropic</option>
            <option>Google</option>
            <option>Outro</option>
          </select>

          <div className="text-sm font-semibold">API Key</div>
          <input className="w-full rounded-xl2 border border-line px-3 py-2 text-sm" placeholder="Cole sua chave aqui (armazenamento seguro — depois implementamos)" />

          <button className="rounded-xl2 bg-olive px-4 py-2 text-sm font-medium text-white hover:opacity-95">
            Salvar conexão
          </button>

          <div className="text-xs text-black/50">
            Observação: neste commit inicial, a chave ainda não é armazenada — é só a tela e o fluxo.
          </div>
        </div>
      </div>
    </AppShell>
  );
}
