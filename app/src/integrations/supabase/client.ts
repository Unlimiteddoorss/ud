import { createClient } from '@supabase/supabase-js'

export type SupabaseClientBrowser = ReturnType<typeof createClient>

export function createSupabaseClient() {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

  if (!supabaseUrl || !supabaseAnonKey) {
    if (import.meta.env.DEV) {
      console.warn('Supabase env variables are not set. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY')
    }
  }

  return createClient(supabaseUrl ?? '', supabaseAnonKey ?? '')
}

