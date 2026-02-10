import { Button } from "@/components/Button";
import Link from "next/link";

export default function Login() {
  return (
    <div className="min-h-screen grid place-items-center px-5">
      <div className="w-full max-w-md rounded-xl2 border border-line bg-white p-6">
        <div className="text-xl font-semibold">Entrar</div>
        <div className="mt-1 text-sm text-black/60">Acesso ao ambiente STELLA LUZ.</div>

        <form className="mt-6 space-y-3">
          <input className="w-full rounded-xl2 border border-line px-4 py-2 text-sm" placeholder="E-mail" />
          <input className="w-full rounded-xl2 border border-line px-4 py-2 text-sm" placeholder="Senha" type="password" />
          <Button type="submit">Entrar</Button>
        </form>

        <div className="mt-4 text-sm text-black/60">
          Não tem conta? <Link className="underline underline-offset-4" href="/app/register">Criar conta</Link>
        </div>
      </div>
    </div>
  );
}
