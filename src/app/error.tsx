'use client'

export default function Error({
    error: _error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    return (
        <div className="flex min-h-[40vh] flex-col items-center justify-center px-4 text-center sm:min-h-[50vh]">
            <div className="rounded-xl border border-gray-800 bg-gray-900 p-6 shadow-lg shadow-black/20 sm:rounded-2xl sm:p-8">
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                    Algo salió mal
                </h2>
                <p className="mt-2 text-xs text-gray-400 sm:text-sm">
                    Ocurrió un error inesperado. Por favor, intenta de nuevo.
                </p>
                <button
                    onClick={() => reset()}
                    className="mt-5 rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-purple-500 active:scale-[0.98] sm:mt-6"
                >
                    Intentar de nuevo
                </button>
            </div>
        </div>
    )
}
