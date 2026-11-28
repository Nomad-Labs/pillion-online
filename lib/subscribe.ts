'use client';

import { supabase } from './supabase';

export async function subscribeEmail(email: string): Promise<{ ok: boolean; message: string }> {
  const clean = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
    return { ok: false, message: 'Please enter a valid email address.' };
  }
  const { error } = await supabase.from('subscribers').insert({ email: clean });
  if (error) {
    if (error.code === '23505') {
      return { ok: true, message: "You're already on the list — we'll be in touch!" };
    }
    return { ok: false, message: 'Something went wrong. Please try again.' };
  }
  return { ok: true, message: "You're in! We'll email you the moment Pillion launches." };
}
