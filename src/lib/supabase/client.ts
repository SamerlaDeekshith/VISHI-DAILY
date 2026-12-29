import { createBrowserClient } from '@supabase/ssr';

// These local-only defaults allow the public storefront to render without a
// Supabase project. Auth requests need the real values from .env.local.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'http://127.0.0.1:54321';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? 'local-development-key';

export function createClient() {
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
}
