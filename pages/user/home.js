import { useRouter } from 'next/router';
import React, { useContext, useEffect, useState } from 'react'


import { AppContext } from '../_app';
import { createClient } from "@supabase/supabase-js";
import Link from 'next/link';
import ThemeToggle from '../components/ThemeToggle';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

function Home() {
    const router = useRouter()
    const [id,setId]=useState(null);
    const [cd,setCD]=useState(false);
    const {state, refreshChannels} = useContext(AppContext)
    useEffect(() => {
        supabase.auth.getSession()
            .then((re) => {
                if(re.data.session == null){
                  router.push('signin');
                }
              }).catch((err)=>{
                console.log(err);
              });
    }, [router])
    const deleteChannel=async()=>{
        const { data } = await supabase.auth.getSession();
        const response = await fetch('/api/deletechannel',{
            method:'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${data.session?.access_token}`
            },
            body: JSON.stringify({id})
        });
        const result = await response.json();
        if (!response.ok) {
            alert(result.error || 'Unable to delete channel');
            return;
        }
        await refreshChannels();
        setId(null);
        setCD(false);
    }
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 text-slate-950 dark:bg-slate-950 dark:text-white">
        <header className="mx-auto mb-6 flex max-w-5xl items-center justify-between">
          <Link href="/" className="font-bold text-sky-500">← OurTV</Link>
          <ThemeToggle compact />
        </header>
        <div className={`mx-auto mb-4 w-full max-w-sm text-slate-950 dark:text-white`}>
            
        <select onChange={(e)=>{setId(e.target.value); setCD(false)}} className={`w-full ${styles.input}`}>
            <option value={[]}>Update Channel</option>
                {state.map(r=>(<option key={r.id} value={r.id}>{r.name}</option>))}
            </select>
            {id&&<button className=" bg-red-500 dark:bg-red-800 w-full mx-auto rounded-xl my-2" onClick={()=>setCD(true)}>Delete</button>}
            {id&&(cd&&<button className=" bg-red-500 dark:bg-red-800 w-full mx-auto rounded-xl my-2" onClick={deleteChannel}>Confirm Delete</button>)}
        </div>
        {!id&&<AddModal/>}
        {id&& <UpdateModal p={id}/>}
        

    </div>
  )
}

export default Home
const styles = {
    input: 'px-2 py-1 rounded-sm'
}
function AddModal(){
    const {state, refreshChannels} = useContext(AppContext)
    const [user, setUser] = useState({
        name : '',
        imgUrl : '',
        low : '',
        mid : '',
        high : '',
        hd : '',
        language : '',
        category : '',
   })

    const HandelSubmit=async(e)=>{
        e.preventDefault();
        const normalizedName = user.name.trim().toLowerCase();
        const exist = state.filter(r=>r.name?.trim().toLowerCase() === normalizedName);
        if(exist.length == 0){
            const { data } = await supabase.auth.getSession();
            const response = await fetch('/api/addChannel',{
                method:'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${data.session?.access_token}`
                },
                body:JSON.stringify(user)
            });
            const result = await response.json();
            if (!response.ok) {
                alert(result.error || 'Unable to add channel');
                return;
            }
            await refreshChannels();
            setUser({
                name: '', imgUrl: '', low: '', mid: '', high: '',
                hd: '', language: '', category: ''
            });
        } else {
            alert('A channel with this name already exists');
        }
    }
    const HandelChange= (e)=>{
        setUser({...user, [e.target.name]:e.target.value})
    }
    useEffect(()=>{
    },[state])

    return(
        <form onSubmit={HandelSubmit} className="col-8 mx-auto flex w-11/12 max-w-2xl flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-slate-950 shadow-lg dark:border-white/10 dark:bg-slate-900 dark:text-white">
            <h6 className="text-lg font-bold">Add New Channel</h6>
            <input name="name" className={'form-control my-1 '+ styles.input} type="text" onChange={HandelChange} placeholder='name'/>
            <input name="imgUrl" className={'form-control my-1 '+ styles.input} type="text" onChange={HandelChange} placeholder='imgUrl'/>
            <input name="low" className={'form-control my-1 '+ styles.input} type="text" onChange={HandelChange} placeholder='low'/>
            <input name="mid" className={'form-control my-1 '+ styles.input} type="text" onChange={HandelChange} placeholder='mid'/>
            <input name="high" className={'form-control my-1 '+ styles.input} type="text" onChange={HandelChange} placeholder='high'/>
            <input name="hd" className={'form-control my-1 '+ styles.input} type="text" onChange={HandelChange} placeholder='hd'/>
            <input name="language" className={'form-control my-1 '+ styles.input} type="text" onChange={HandelChange} placeholder='language'/>
            <input name="category" className={'form-control my-1 '+ styles.input} type="text" onChange={HandelChange} placeholder='category'/>
            <button type={'submit'} className="bg-slate-500 dark:bg-slate-900 w-1/4 mx-auto rounded-xl">Add</button>
        </form>
    )

}
function UpdateModal({p}){
    const {state, refreshChannels} = useContext(AppContext)
    const [user, setUser] = useState({
        name : '',
        imgUrl : '',
        low : '',
        mid : '',
        high : '',
        hd : '',
        language : '',
        category : '',
        id:''
   })

    const HandelSubmit=async(e)=>{
        e.preventDefault();
            const { data } = await supabase.auth.getSession();
            const response = await fetch('/api/updatechannel',{
                method:'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${data.session?.access_token}`
                },
                body:JSON.stringify(user)
            });
            const result = await response.json();
            if (!response.ok) {
                alert(result.error || 'Unable to update channel');
                return;
            }
            await refreshChannels();
            alert("updated");
    }
    const HandelChange= (e)=>{
        setUser({...user, [e.target.name]:e.target.value})
    }
    useEffect(()=>{
        const t= state.filter(r=>r.id==p)[0];
        setUser({
            name : t?.name,
            imgUrl : t?.imgUrl,
            low : t?.quality?.low ,
            mid : t?.quality?.mid,
            high : t?.quality?.high ,
            hd : t?.quality?.hd ,
            language : t?.language ,
            category : t?.category ,
            id:t?.id 
        })
    },[state,p])
    return(
        <form onSubmit={HandelSubmit} className="col-8 mx-auto flex w-11/12 max-w-2xl flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 text-slate-950 shadow-lg dark:border-white/10 dark:bg-slate-900 dark:text-white">
            <input name="name" className={'form-control my-1 ' + styles.input} type="text" onChange={HandelChange} placeholder='name' value={user?.name}/>
            <input name="imgUrl" className={'form-control my-1 ' + styles.input} type="text" onChange={HandelChange} placeholder='imgUrl' value={user?.imgUrl}/>
            <input name="low" className={'form-control my-1 ' + styles.input} type="text" onChange={HandelChange} placeholder='low' value={user?.low}/>
            <input name="mid" className={'form-control my-1 ' + styles.input} type="text" onChange={HandelChange} placeholder='mid'value={user?.mid}/>
            <input name="high" className={'form-control my-1 ' + styles.input} type="text" onChange={HandelChange} placeholder='high' value={user?.high}/>
            <input name="hd" className={'form-control my-1 ' + styles.input} type="text" onChange={HandelChange} placeholder='hd' value={user?.hd}/>
            <input name="language" className={'form-control my-1 ' + styles.input} type="text" onChange={HandelChange} placeholder='language' value={user?.language}/>
            <input name="category" className={'form-control my-1 ' + styles.input} type="text" onChange={HandelChange} placeholder='category'value={user?.category}/>
            <button type={'submit'} className=" bg-slate-500 dark:bg-slate-900 w-1/4 mx-auto rounded-xl">Update</button>
        </form>
        
    )

}