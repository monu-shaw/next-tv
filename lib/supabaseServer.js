import { createClient } from '@supabase/supabase-js';

export function createSupabaseServerClient(req) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error('Supabase environment variables are not configured');
  }

  const authorization = req.headers.authorization;
  return createClient(url, anonKey, {
    global: authorization
      ? { headers: { Authorization: authorization } }
      : {},
  });
}

export async function requireAuthenticatedUser(req) {
  const authorization = req.headers.authorization;
  const token = authorization?.startsWith('Bearer ')
    ? authorization.slice(7)
    : null;

  if (!token) {
    return { user: null, error: 'Authentication required' };
  }

  const supabase = createSupabaseServerClient(req);
  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data.user) {
    return { user: null, error: 'Invalid or expired session' };
  }

  return { user: data.user, error: null };
}
