'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useTransition } from 'react';
import { register } from './actions';
import Link from 'next/link';

function RegisterForm() {
    const searchParams = useSearchParams();
    const error = searchParams.get('error');
    const [isPending, startTransition] = useTransition();

    return (
        <div className="flex min-h-[60vh] items-center justify-center px-4 sm:min-h-[70vh]">
            <div className="w-full max-w-md space-y-6 rounded-xl border border-gray-800 bg-gray-900 p-6 shadow-xl shadow-black/40 sm:space-y-8 sm:rounded-2xl sm:p-8">
                <div className="text-center">
                    <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        Crear cuenta
                    </h2>
                    <p className="mt-1.5 text-sm text-gray-400 sm:mt-2">
                        Regístrate para comenzar
                    </p>
                </div>
                {error && (
                    <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400 sm:p-4">
                        {error}
                    </div>
                )}
                <form
                    className="space-y-4 sm:space-y-5"
                    action={(formData: FormData) =>
                        startTransition(() => register(formData))
                    }
                >
                    <div>
                        <label className="block text-sm font-medium text-gray-300">
                            Email
                        </label>
                        <input
                            name="email"
                            type="email"
                            required
                            placeholder="tu@email.com"
                            className="mt-1.5 block w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2.5 text-sm text-white placeholder-gray-500 transition focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300">
                            Contraseña
                        </label>
                        <input
                            name="password"
                            type="password"
                            required
                            minLength={6}
                            placeholder="Mínimo 6 caracteres"
                            className="mt-1.5 block w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2.5 text-sm text-white placeholder-gray-500 transition focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isPending}
                        className="w-full rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 active:scale-[0.98] disabled:opacity-50"
                    >
                        {isPending ? 'Creando cuenta...' : 'Crear cuenta'}
                    </button>
                </form>
                <p className="text-center text-sm text-gray-500">
                    ¿Ya tienes una cuenta?{' '}
                    <Link href="/login" className="font-medium text-purple-400 transition hover:text-purple-300">
                        Inicia sesión
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default function RegisterPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[60vh] items-center justify-center sm:min-h-[70vh]">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-purple-500 border-t-transparent" />
                </div>
            }
        >
            <RegisterForm />
        </Suspense>
    );
}
