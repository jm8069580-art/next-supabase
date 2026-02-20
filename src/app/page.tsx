import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export default async function HomePage() {
    const supabase = await createClient()
    const {
        data: { user },
    } = await supabase.auth.getUser()

    return (
        <div className="flex flex-col items-center justify-center px-2 py-12 text-center sm:py-20">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Bienvenido a{' '}
                <span className="bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Mi App
                </span>
            </h1>
            <p className="mt-3 max-w-md text-base text-gray-400 sm:mt-4 sm:max-w-lg sm:text-lg">
                Aplicación construida con Next.js 16 y Supabase.
            </p>
            <div className="mt-6 flex w-full flex-col gap-3 px-4 sm:mt-8 sm:w-auto sm:flex-row sm:gap-4 sm:px-0">
                {user ? (
                    <Link
                        href="/dashboard"
                        className="rounded-lg bg-purple-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-purple-500"
                    >
                        Ir al Dashboard
                    </Link>
                ) : (
                    <>
                        <Link
                            href="/login"
                            className="rounded-lg bg-purple-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-purple-500"
                        >
                            Iniciar sesión
                        </Link>
                        <Link
                            href="/register"
                            className="rounded-lg border border-gray-700 bg-gray-900 px-6 py-3 text-center text-sm font-semibold text-gray-300 shadow-sm transition hover:border-purple-500 hover:text-white"
                        >
                            Registrarse
                        </Link>
                    </>
                )}
            </div>
        </div>
    )
}
