import { createSupabaseServerClient, requireAuthenticatedUser } from '../../lib/supabaseServer';

// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
export default async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { user, error: authError } = await requireAuthenticatedUser(req);
  if (!user) {
    return res.status(401).json({ error: authError });
  }

  try {
    const { id } = req.body;
    if (!id) {
      return res.status(400).json({ error: 'Channel id is required' });
    }

    const supabase = createSupabaseServerClient(req);
    const { data, error } = await supabase
      .from('channel')
      .delete()
      .eq('id', id)
      .select();

    if (error) {
      return res.status(500).json({ error: error.message });
    }
    return res.status(200).json({ data });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Unable to delete channel' });
  }
}

