
import supabase from './supabase'

export async function signUp(fullName, email, password) {
  if (password.length < 8) {
    return {
      error: { message: 'Password must be at least 8 characters.' }
    }
  }

  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: password,
    options: {
      data: {
        full_name: fullName
      }
    }
  })

  return { data, error }
}
