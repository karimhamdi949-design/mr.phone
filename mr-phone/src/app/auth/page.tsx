'use client';
import {useState} from 'react'; import {useRouter} from 'next/navigation'; import Link from 'next/link'; import {useApp} from '@/context/AppContext';
export default function Auth(){
const {login}=useApp(); const r=useRouter();
const [role,setRole]=useState<'customer'|'store'>('customer'); const [mode,setMode]=useState<'login'|'register'>('register');
const [f,setF]=useState({name:'',email:'',pass:'',phone:''}); const [err,setErr]=useState('');
const up=(k:string,v:string)=>setF({...f,[k]:v});
const submit=(e:any)=>{e.preventDefault();
 if(!f.email.includes('@')||f.pass.length<4) return setErr('أدخل بريدا صحيحا وكلمة مرور 4 أحرف على الأقل');
 if(role==='store'&&mode==='register'&&(!f.name.trim()||f.phone.trim().length<8)) return setErr('اسم المتجر ورقم الهاتف مطلوبان لحساب المتجر');
 const name=f.name.trim()||f.email.split('@')[0];
 login({name,email:f.email,role,phone:f.phone}); r.push(role==='store'?'/seller':'/dashboard')};
return <div className="pt-10 max-w-md mx-auto">
<div className="tile p-6 md:p-8">
<h1 className="text-2xl font-black text-center">{role==='store'?'حساب المتجر':'حسابك'}</h1>
<div className="flex bg-zinc-100 rounded-full p-1 mt-5">{([['customer','زبون'],['store','متجر']] as const).map(([v,l])=><button key={v} onClick={()=>{setRole(v);setErr('')}} className={`flex-1 py-2.5 rounded-full font-bold text-sm ${role===v?'bg-white shadow':''}`}>{l}</button>)}</div>
<p className={`text-sm mt-4 rounded-2xl p-3 ${role==='store'?'bg-amber-50 text-amber-800':'bg-[var(--accent-soft)] text-[#1b2470]'}`}>{role==='store'?'حساب المتجر إلزامي لإضافة المنتجات وتقديم العروض واستقبال الطلبات.':'الحساب اختياري للزبائن. تقدر تتصفح وتقارن وتحفظ وتنشر طلبك بدونه، والحساب يحفظ بياناتك على كل أجهزتك.'}</p>
<div className="flex bg-zinc-100 rounded-full p-1 mt-4">{([['register','إنشاء حساب'],['login','دخول']] as const).map(([v,l])=><button key={v} onClick={()=>setMode(v)} className={`flex-1 py-2 rounded-full font-bold text-sm ${mode===v?'bg-white shadow':''}`}>{l}</button>)}</div>
<form onSubmit={submit} className="space-y-3 mt-4">
{mode==='register'&&<input value={f.name} onChange={e=>up('name',e.target.value)} placeholder={role==='store'?'اسم المتجر':'الاسم (اختياري)'} className="w-full border rounded-xl px-4 py-3"/>}
{role==='store'&&mode==='register'&&<input value={f.phone} onChange={e=>up('phone',e.target.value)} placeholder="رقم الهاتف / واتساب" inputMode="tel" className="w-full border rounded-xl px-4 py-3" dir="ltr"/>}
<input value={f.email} onChange={e=>up('email',e.target.value)} placeholder="البريد الإلكتروني" type="email" className="w-full border rounded-xl px-4 py-3" dir="ltr"/>
<input value={f.pass} onChange={e=>up('pass',e.target.value)} placeholder="كلمة المرور" type="password" className="w-full border rounded-xl px-4 py-3" dir="ltr"/>
{err&&<p className="text-red-600 text-sm">{err}</p>}
<button className="btn btn-accent w-full !py-3.5">{mode==='login'?'دخول':role==='store'?'تسجيل المتجر':'إنشاء حساب مجانا'}</button>
<p className="text-xs text-zinc-400 text-center">Demo Mode - في الإنتاج يُستبدل بـ Supabase Auth.</p></form></div>
{role==='customer'&&<Link href="/explore" className="block text-center mt-4 font-bold text-[var(--accent)]">أو تابع التصفح كضيف ←</Link>}
</div>}
