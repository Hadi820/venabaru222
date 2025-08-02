import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://sbdcmjvkfskddvtmctyb.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNiZGNtanZrZnNrZGR2dG1jdHliIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQwOTA3MDcsImV4cCI6MjA2OTY2NjcwN30.hDc-Jx-xwpoElk-MgWx4W_LAv5Q5iIwteaFC9eomjrg'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
