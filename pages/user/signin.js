import { useRouter } from 'next/router';
import React, { useEffect } from 'react'
import { createClient } from "@supabase/supabase-js";
import ThemeToggle from '../components/ThemeToggle';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);




function SignIn() {
  const router = useRouter()
  useEffect(()=>{
    supabase.auth.getSession()
            .then((re) => {
                if(re.data.session != null){
                  router.push('home');
                }
              }).catch((err)=>{
                console.log(err);
              });
  },[])
  const handelSubmit=(e)=>{
    e.preventDefault()
    
    const f=()=> e.target;
    const password = f().password.value
    const email = f().email.value
    
    supabase.auth.signInWithPassword({ email, password})
    .then((re) => {
        if(re.data.session != null){
          router.push('home');
        }else{
          alert(re.error.message)
        }
      }).catch((err)=>{
      });
  }
  return (
    <div className='relative flex min-h-screen items-center justify-center bg-slate-50 px-4 text-slate-950 dark:bg-slate-950 dark:text-white'>
      <div className="absolute right-4 top-4"><ThemeToggle compact /></div>
      <form className='flex w-full max-w-sm flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 text-slate-950 shadow-xl dark:border-white/10 dark:bg-slate-900 dark:text-white' onSubmit={handelSubmit}>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-500">OurTV</p>
          <h1 className="mt-1 text-2xl font-bold">Welcome back</h1>
        </div>
        <label className="text-sm font-semibold" htmlFor="email">Email</label>
        <input type={`email`} name='email' id='email' required  placeholder='you@example.com' className='h-11 rounded-xl border border-slate-200 px-3 outline-none transition focus:border-sky-500 dark:border-white/10 dark:bg-slate-950'/>
        <label className="text-sm font-semibold" htmlFor="password">Password</label>
        <input type={`password`} name='password' id='password' required  placeholder='Password' className='h-11 rounded-xl border border-slate-200 px-3 outline-none transition focus:border-sky-500 dark:border-white/10 dark:bg-slate-950'/>
        <button className='mt-2 h-11 rounded-xl bg-sky-500 font-bold text-white shadow-lg shadow-sky-500/20 transition hover:bg-sky-600' type='submit' >Sign in</button>
      </form>
    </div>
  )
}

export default SignIn