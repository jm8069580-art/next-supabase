// Environment variable validation — import this early (e.g. in layout or middleware)
// to fail fast with clear error messages if env vars are missing.

function getEnvVar(name: string): string {
    const value = process.env[name]
    if (!value) {
        throw new Error(
            `❌ Missing environment variable: ${name}. ` +
            'Please check your .env file.'
        )
    }
    return value
}

export const env = {
    supabaseUrl: getEnvVar('NEXT_PUBLIC_SUPABASE_URL'),
    supabaseAnonKey: getEnvVar('NEXT_PUBLIC_SUPABASE_ANON_KEY'),
} as const
