import dotenv from "dotenv"
import { createClient } from "@supabase/supabase-js"

dotenv.config()

export const supabaseUrl = process.env.SUPABASE_URL
export const supabaseKey = process.env.SUPABASE_KEY

export const supabaseClient = createClient(supabaseUrl, supabaseKey)