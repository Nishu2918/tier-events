// utils/supabase/types.ts
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json }
  | Json[];

export type Database = {
  public: {
    Tables: {
      events: {
        Row: {
          id: number;
          title: string;
          description: string;
          tier: "free" | "silver" | "gold";
          event_date: string;
          image_url: string;
          created_at: string;
        };
        Insert: {
          id?: number;
          title: string;
          description: string;
          tier: "free" | "silver" | "gold";
          event_date: string;
          image_url: string;
          created_at?: string;
        };
        Update: Partial<{
          title: string;
          description: string;
          tier: "free" | "silver" | "gold";
          event_date: string;
          image_url: string;
          created_at: string;
        }>;
      };
    };
    Views: {};
    Functions: {};
    Enums: {};
  };
};
