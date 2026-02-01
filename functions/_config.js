import { createClient } from '@supabase/supabase-js'
const supabaseUrl = 'https://imxbweulukghbhaqylkm.supabase.co'
const supabaseKey = process.env.SUPABASE_KEY
const supabase = createClient(supabaseUrl, supabaseKey)
export const JWT_SECRET = process.env.JWT_SECRET;

