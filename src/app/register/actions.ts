'use server'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function register(formData: FormData) {
    const emailVal = formData.get('email')
    const passwordVal = formData.get('password')

    if (typeof emailVal !== 'string' || typeof passwordVal !== 'string') {
        redirect('/register?error=' + encodeURIComponent('Correo y contraseña son requeridos'))
    }

    const email = emailVal.trim()
    const password = passwordVal.trim()

    if (!email || !password) {
        redirect('/register?error=' + encodeURIComponent('Correo y contraseña no pueden estar vacíos'))
    }

    if (password.length < 6) {
        redirect('/register?error=' + encodeURIComponent('La contraseña debe tener al menos 6 caracteres'))
    }

    const supabase = await createClient()
    const { error } = await supabase.auth.signUp({
        email,
        password,
    })

    if (error) redirect('/register?error=' + encodeURIComponent(error.message))
    redirect('/login?error=' + encodeURIComponent('¡Registro exitoso! Revisa tu correo para confirmar tu cuenta.'))
}
