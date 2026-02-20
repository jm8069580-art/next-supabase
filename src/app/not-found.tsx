import Link from 'next/link'

export default function NotFound() {
    return (
        <div className="flex min-h-[40vh] flex-col items-center justify-center px-4 text-center sm:min-h-[50vh]">
            <div className="rounded-xl border border-gray-800 bg-gray-900 p-6 shadow-lg shadow-black/20 sm:rounded-2xl sm:p-8">
                <p className="text-4xl font-bold text-purple-500 sm:text-5xl">404</p>
                <h2 className="mt-3 text-xl font-bold text-white sm:mt-4 sm:text-2xl">
                    Página no encontrada
                </h2>
                <p className="mt-2 text-xs text-gray-400 sm:text-sm">
                    Lo sentimos, no pudimos encontrar la página que buscas.
                </p>
                <Link
                    href="/"
                    className="mt-5 inline-block rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-500 active:scale-[0.98] sm:mt-6"
                >
                    Volver al inicio
                </Link>
            </div>
        </div>
    )
}
