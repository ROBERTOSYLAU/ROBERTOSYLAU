import Link from "next/link";
import { Container } from "@/components/Container";

export default function Arquitetura() {
  return (
    <div className="min-h-screen">
      <div className="border-b border-line bg-white">
        <Container>
          <div className="py-6">
            <div className="text-2xl font-semibold tracking-tight">Projetos de Arquitetura</div>
            <div className="text-sm text-black/60">Em breve.</div>
          </div>
        </Container>
      </div>
      <Container>
        <div className="py-10 text-sm text-black/70">
          Esta área será a landing para captação de clientes finais que desejam contratar projetos com a Stella.
          <div className="mt-4">
            <Link className="underline underline-offset-4" href="/">Voltar</Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
