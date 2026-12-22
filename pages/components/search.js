import Link from 'next/link';
import React, { useEffect, useState } from 'react'

function Search(props) {
  
    const setSearch = (x)=>{
        const query = x.trim().toLowerCase();
        props.setChannel(props.defChannel.filter(r=>r.name?.toLowerCase().includes(query)));
    }
    const [Filter, setFiltr] = useState(false);
    const [lang, setLang]= useState('1');
    const[genre, setGenre]= useState('1');
    const categories = [... new Set(props.defChannel?.map(r=>r.category))];
    const languages = [... new Set(props.defChannel?.map(r=>r.language))];
    useEffect(()=>{
      if(lang === '1'){
        if(genre === '1'){
          props.setChannel(props.defChannel)
        }else{
          props.setChannel(props.defChannel.filter(r=>r.category == genre));
        }
      }else{
        if(genre === '1'){
          props.setChannel(props.defChannel.filter(r=>r.language == lang))
        }else{
          props.setChannel(props.defChannel.filter(r=>r.language == lang).filter(r=>r.category == genre));
        }
      }
    },[lang,genre]);

    useEffect(()=>{
      props.setChannel(props.channel)
    },[])

  return (
    <>
    <button type="button" aria-label="Search channels" className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-sky-300 hover:text-sky-600 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300" onClick={()=>props.setDisplay(!props.display)}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></svg>
    </button>
    <button type="button" aria-label="Filter channels" aria-expanded={Filter} className={`grid h-10 w-10 place-items-center rounded-xl border transition ${Filter?'border-sky-500 bg-sky-50 text-sky-600 dark:bg-sky-950':'border-slate-200 bg-white text-slate-600 hover:border-sky-300 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300'}`} onClick={()=>setFiltr(!Filter)}>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 7h16M4 17h16" /><circle cx="9" cy="7" r="2" fill="currentColor" /><circle cx="15" cy="17" r="2" fill="currentColor" /></svg>
    </button>
    <Link href="/user/home" aria-label="Admin" className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-sky-300 hover:text-sky-600 dark:border-white/10 dark:bg-slate-900 dark:text-slate-300">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></svg>
    </Link>
    <div className={`absolute left-4 right-4 top-[64px] mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-3 shadow-xl dark:border-white/10 dark:bg-slate-900 ${Filter?'':'hidden'}`}>
      <div className="grid grid-cols-2 gap-2">
      <select aria-label="Language" className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-950 dark:border-white/10 dark:bg-slate-900 dark:text-white" onChange={(e)=>setLang(e.target.value)}>
      <option value="1" className="text-slate-950 dark:bg-slate-900 dark:text-white">Language</option>
        {languages.map((r,i)=> <option key={`${i}+a`} value={r} className="text-slate-950 dark:bg-slate-900 dark:text-white">{r}</option>)}
      </select>
      <select aria-label="Genre" className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-950 dark:border-white/10 dark:bg-slate-900 dark:text-white" onChange={(e)=>setGenre(e.target.value)}>
      <option value="1" className="text-slate-950 dark:bg-slate-900 dark:text-white">Genre</option>
        {categories.map((r,i)=> <option key={i+'b'} value={r} className="text-slate-950 dark:bg-slate-900 dark:text-white">{r}</option>)}
      </select>
      </div>
    </div>

    <div className={`fixed inset-x-0 top-[72px] z-50 mx-auto w-[calc(100%-2rem)] max-w-xl transition ${props.display?'':'pointer-events-none -translate-y-3 opacity-0'}`}>
      <div className="flex items-center rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl dark:border-white/10 dark:bg-slate-900">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="mx-3 h-4 w-4 shrink-0 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4 4" /></svg>
        <input autoFocus={props.display} className="h-11 min-w-0 flex-1 bg-transparent px-1 text-base outline-none" placeholder="Search channels" onChange={(e)=>setSearch(e.target.value)} />
        <button type="button" aria-label="Close search" className="grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" onClick={()=>props.setDisplay(false)}>×</button>
      </div>
    </div>
    
    </>
    
  )
}

export default Search