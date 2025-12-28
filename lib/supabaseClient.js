// Supabase client wrapper - used throughout the app for database & auth
import { createClient } from "@supabase/supabase-js";

// These env vars are expected in .env.local (NEXT_PUBLIC_* for client side)
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);
