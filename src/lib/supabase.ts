import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const isConfigured = !!url && !!key;

let client: SupabaseClient | undefined;

export function supabase(): SupabaseClient {
  return (client ??= createClient(url!, key!));
}
