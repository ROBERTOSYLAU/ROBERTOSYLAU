import { Container } from "@/components/Container";
import { Brand } from "@/components/Brand";
import { Button } from "@/components/Button";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <header className="border-b border-line bg-white">
        <Container>
          <div className="flex items-center justify-between py-5">
            <Brand />
            <div className="flex items-center gap-2">
              <Button href="/app/login" variant="ghost">Entrar</Button>
              <Button href="/app/register">Criar conta</Button>
            </div>
          </div>
        </Container>
      </header>

      <main>
        <section className="py-14 sm:py-20">
          <Container>
            <div className="grid gap-10 sm:grid-cols-2 sm:items-center">
              <div className="space-y-4">
                <div className="inline-flex rounded-xl2 border border-line bg-white px-3 py-1 text-xs font-medium text-black/70">
                  Plataforma premium para arquitetos e escritórios
                </div>
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                  Renders profissionais em minutos.
                </h1>
                <p className="text-lg text-black/70">
                  Organize projetos, trabalhe em equipe e gere imagens fotorrealistas com seu fluxo pronto.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Button href="/app/login" variant="ghost">Entrar</Button>
                  <Button href="/app/register">Criar conta</Button>
                  <Link className="text-sm text-black/60 underline underline-offset-4" href="/arquitetura">
                    Projetos de Arquitetura — em breve
                  </Link>
                </div>
              </div>

              <div className="rounded-xl2 border border-line bg-white p-5">
                <div className="grid gap-3">
                  <div className="rounded-xl2 border border-line p-4">
                    <div className="text-sm font-medium">1. Crie um projeto</div>
                    <div className="text-sm text-black/60">Cliente, etapas e equipe.</div>
                  </div>
                  <div className="rounded-xl2 border border-line p-4">
                    <div className="text-sm font-medium">2. Suba seu print/foto</div>
                    <div className="text-sm text-black/60">SketchUp/Revit, planta, referências.</div>
                  </div>
                  <div className="rounded-xl2 border border-line p-4">
                    <div className="text-sm font-medium">3. Escolha estilo e gere</div>
                    <div className="text-sm text-black/60">Sem prompt: seleção guiada.</div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section className="pb-16">
          <Container>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                ["Ganho de tempo", "Fluxo pronto por projeto e ambiente."],
                ["Padrão de qualidade", "Presets e consistência visual."],
                ["Colaboração", "Tudo centralizado para a equipe."],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl2 border border-line bg-white p-5">
                  <div className="text-sm font-semibold">{t}</div>
                  <div className="mt-1 text-sm text-black/60">{d}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl2 border border-line bg-white p-5">
              <div className="text-sm font-semibold">BYOK (sua conta, seu controle)</div>
              <div className="mt-1 text-sm text-black/60">
                Você conecta sua conta e mantém controle do seu consumo. O STELLA LUZ entrega a experiência,
                organização e o fluxo.
              </div>
            </div>
          </Container>
        </section>

        <footer className="border-t border-line bg-white py-10">
          <Container>
            <div className="flex flex-col gap-2 text-sm text-black/60 sm:flex-row sm:items-center sm:justify-between">
              <div>© {new Date().getFullYear()} STELLA LUZ</div>
              <div className="flex gap-4">
                <a className="underline underline-offset-4" href="#">Termos</a>
                <a className="underline underline-offset-4" href="#">Privacidade</a>
                <a className="underline underline-offset-4" href="#">Suporte</a>
              </div>
            </div>
          </Container>
        </footer>
      </main>
    </div>
  );
}
