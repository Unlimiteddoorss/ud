// Minimal placeholder types for Supabase. Replace with generated types later.
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

// Extend this interface with your actual database types when available.
export interface Database {}

