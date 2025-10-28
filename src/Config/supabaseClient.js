import { createClient } from "@supabase/supabase-js";

// Env variables ko yahan import kar rahe hain
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

// Client create karo
export const supabase = createClient(supabaseUrl, supabaseKey);
