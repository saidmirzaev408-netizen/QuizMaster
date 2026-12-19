import { createClient } from '@supabase/supabase-js';

// Read Supabase credentials from Vite environment variables (.env)
const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://sfxuucaipkqwdyixghjj.supabase.co';
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_yoniGnd5Ff2XckKTrI3--A_VJ4YijwI';

// Create and export the shared Supabase client instance
export const supabase = createClient(supabaseUrl, supabasePublishableKey);

