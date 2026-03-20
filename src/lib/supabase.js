import { createClient } from "@supabase/supabase-js";

const env = typeof import.meta !== "undefined" ? import.meta.env : undefined;

const supabaseUrl = env?.VITE_SUPABASE_URL || "";
const supabaseAnonKey = env?.VITE_SUPABASE_ANON_KEY || "";

export const adminSecret = env?.VITE_ADMIN_PASSWORD || "123456";

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;