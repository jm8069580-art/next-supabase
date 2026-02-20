// src/app/login/actions.ts
'use server'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function login(formData: FormData) {
  // basic validation
  const emailVal = formData.get('email')
  const passwordVal = formData.get('password')

  if (typeof emailVal !== 'string' || typeof passwordVal !== 'string') {
    redirect('/login?error=' + encodeURIComponent('Correo y contraseña son requeridos'))
  }

  const email = emailVal.trim()
  const password = passwordVal.trim()

  if (!email || !password) {
    redirect('/login?error=' + encodeURIComponent('Correo y contraseña no pueden estar vacíos'))
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) redirect('/login?error=' + encodeURIComponent(error.message))
  redirect('/dashboard')
}