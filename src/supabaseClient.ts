import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://oztfilmarsquizlecbsf.supabase.co";
const supabaseAnonKey = "sb_publishable_E1xo7AOaqtsoWsLIjKHw8w_fljTZwIJ";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
