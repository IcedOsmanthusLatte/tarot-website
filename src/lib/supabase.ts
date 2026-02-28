import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://xxxxxxxxxxxxxxxxxxxx.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.placeholder'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      readings: {
        Row: {
          id: string
          user_id: string
          spread_type: string
          cards: Array<{ id: number; reversed: boolean }>
          question: string | null
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          spread_type: string
          cards: Array<{ id: number; reversed: boolean }>
          question?: string | null
          notes?: string | null
          created_at?: string
        }
      }
    }
  }
}
