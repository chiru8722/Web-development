// src/supabaseClient.js

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://pofxztjjhogzdoifqzyr.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBvZnh6dGpqaG9nemRvaWZxenlyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkyMjA1MTcsImV4cCI6MjA3NDc5NjUxN30.hj3sDr4_dvbUeHhvzyL7ylN-ZQGQpwwsI1qlsVJSyzc'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)