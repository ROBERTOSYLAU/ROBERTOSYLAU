import { Button } from "@/components/Button";
import Link from "next/link";

export default function Register() {
  return (
    <div className="min-h-screen grid place-items-center px-5">
      <div className="w-full max-w-md rounded-xl2 border border-line bg-white p-6">
        <div className="text-xl font-semibold">Criar conta</div>
        <div className="mt-1 text-sm text-black/60">Comece com seu fluxo pronto.</div>

        <form className="mt-6 space-y-3">
          <input className="w-full rounded-xl2 border border-line px-4 py-2 text-sm" placeholder="Nome" />
          <input className="w-full rounded-xl2 border border-line px-4 py-2 text-sm" placeholder="E-mail" />
          <input className="w-full rounded-xl2 border border-line px-4 py-2 text-sm" placeholder="Senha" type="password" />
          <Button type="submit">Criar conta</Button>
        </form>

        <div className="mt-4 text-sm text-black/60">
          Já tem conta? <Link className="underline underline-offset-4" href="/app/login">Entrar</Link>
        </div>
      </div>
    </div>
  );
}
