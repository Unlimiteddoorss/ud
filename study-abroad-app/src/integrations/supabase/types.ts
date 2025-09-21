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
      profiles: {
        Row: {
          id: string
          email: string | null
          full_name: string | null
          role: 'student' | 'agent' | 'admin'
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email?: string | null
          full_name?: string | null
          role?: 'student' | 'agent' | 'admin'
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string | null
          full_name?: string | null
          role?: 'student' | 'agent' | 'admin'
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      universities: {
        Row: {
          id: string
          name: string
          country: string
          city: string
          description: string | null
          logo_url: string | null
          website: string | null
          ranking: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          country: string
          city: string
          description?: string | null
          logo_url?: string | null
          website?: string | null
          ranking?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          country?: string
          city?: string
          description?: string | null
          logo_url?: string | null
          website?: string | null
          ranking?: number | null
          created_at?: string
          updated_at?: string
        }
      }
      programs: {
        Row: {
          id: string
          university_id: string
          name: string
          degree_type: string
          duration: string
          language: string
          tuition_fee: number | null
          description: string | null
          requirements: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          university_id: string
          name: string
          degree_type: string
          duration: string
          language: string
          tuition_fee?: number | null
          description?: string | null
          requirements?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          university_id?: string
          name?: string
          degree_type?: string
          duration?: string
          language?: string
          tuition_fee?: number | null
          description?: string | null
          requirements?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      applications: {
        Row: {
          id: string
          student_id: string
          program_id: string
          status: 'pending' | 'in_review' | 'accepted' | 'rejected'
          submitted_at: string | null
          reviewed_at: string | null
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          student_id: string
          program_id: string
          status?: 'pending' | 'in_review' | 'accepted' | 'rejected'
          submitted_at?: string | null
          reviewed_at?: string | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          program_id?: string
          status?: 'pending' | 'in_review' | 'accepted' | 'rejected'
          submitted_at?: string | null
          reviewed_at?: string | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          application_id: string
          sender_id: string
          content: string
          created_at: string
        }
        Insert: {
          id?: string
          application_id: string
          sender_id: string
          content: string
          created_at?: string
        }
        Update: {
          id?: string
          application_id?: string
          sender_id?: string
          content?: string
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}