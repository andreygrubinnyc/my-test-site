import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  'https://cblqufvdlkklenyzbnso.supabase.co',
  'sb_publishable_1UoufOZ_lNyyGIsK7XO1yw_6IjjIVxC'
)

const { data, error } = await supabase
  .from('tasks')
  .select('*')

console.log(data, error)

const { data, error } = await supabase
  .from('tasks')
  .insert([{ title: 'Новая задача', is_done: false }])

console.log(data, error)

const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'strong-password-123'
})

const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'strong-password-123'
})