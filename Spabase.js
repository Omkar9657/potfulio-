
import { createClient } from
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL =
  'https://fdkizeyzlxgkbdthkljq.supabase.co';

const SUPABASE_KEY =
  'sb_publishable_LJ-PRuKT_XN_ukuzo_8f9g_bpWb6fDL';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
