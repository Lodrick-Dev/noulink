import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
const projectRef = new URL(supabaseUrl).hostname.split(".")[0];

export const supabaseAuthStorageKey = `sb-${projectRef}-auth-token`;
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: { storageKey: supabaseAuthStorageKey },
});
