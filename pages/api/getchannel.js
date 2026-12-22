import { createClient } from '@supabase/supabase-js';

// Next.js API route support: https://nextjs.org/docs/api-routes/introduction
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default (req, res) => {
  
  try {
    supabase
      .from('channel')
      .select('*')
      .then((re) => {
       return res.status(200).json(re)
      }).catch((err)=>{
        return res.status(500).json({ err: err });
      });
  } catch (err) {
    return res.status(500).json({ err: err });
  }
};
