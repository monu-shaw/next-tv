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
    const { name, imgUrl, low, mid, high, hd, language, category } = req.body;
    if (!name?.trim() || !imgUrl?.trim() || !low?.trim() || !language?.trim() || !category?.trim()) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    const supabase = createSupabaseServerClient(req);
    const { data, error } = await supabase
      .from('channel')
      .insert([{ name: name.trim(), imgUrl: imgUrl.trim(), quality: { low, mid, high, hd }, language: language.trim(), category: category.trim() }])
      .select();

    if (error) {
      return res.status(500).json({ error: error.message });
    }
    return res.status(200).json({ data });
  } catch (error) {
    return res.status(500).json({ error: error.message || 'Unable to add channel' });
  }
}

