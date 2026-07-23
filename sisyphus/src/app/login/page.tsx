"use client";
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const mockLogin = (role: string) => {
    document.cookie = `mock_role=${role}; path=/`;
    router.push(role === 'ADMIN' ? '/admin' : '/trainer');
  };
  return (
    <div className="flex h-screen w-full items-center justify-center bg-gray-50">
      <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-8 shadow-lg">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Bienvenido a Sisyphus</h2>
          <p className="mt-2 text-sm text-gray-600">Inicia sesión en tu cuenta</p>
        </div>
        <form className="mt-8 space-y-6" action="#" method="POST">
          <div className="space-y-4 rounded-md shadow-sm">
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input id="email-address" name="email" type="email" autoComplete="email" required className="relative block w-full appearance-none rounded-none rounded-t-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm" placeholder="Email address" />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input id="password" name="password" type="password" autoComplete="current-password" required className="relative block w-full appearance-none rounded-none rounded-b-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm" placeholder="Password" />
            </div>
          </div>

          <div>
            <Button type="submit" className="w-full" onClick={(e) => e.preventDefault()}>
              Iniciar Sesión (No configurado)
            </Button>
            <div className="mt-4 flex flex-col space-y-2 border-t pt-4">
              <p className="text-xs text-center text-gray-500">Opciones de prueba temporal</p>
              <Button type="button" variant="outline" onClick={() => mockLogin('ADMIN')} className="w-full">
                Entrar como Admin
              </Button>
              <Button type="button" variant="outline" onClick={() => mockLogin('TRAINER')} className="w-full">
                Entrar como Trainer
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
