import { createClient } from
"https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://baxwlwzvsomblnehazla.supabase.co";

const SUPABASE_KEY = "sb_publishable_XFpbjczV4HGfn0FdIl0oRQ_z6vKxfmy";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);