// Minimal placeholder types to be extended with your Supabase schema

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      // Add your tables here when ready, e.g. profiles, applications, etc.
    }
    Views: {}
    Functions: {}
    Enums: {}
    CompositeTypes: {}
  }
}

