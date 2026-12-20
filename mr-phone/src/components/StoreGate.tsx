'use client';
import Link from 'next/link'; import {ReactNode} from 'react'; import {useApp} from '@/context/AppContext';
export default function StoreGate({children}:{children:ReactNode}){
const {user}=useApp();
if(user?.role==='store') return <>{children}</>;
return <div className="pt-10 max-w-lg mx-auto"><div className="tile p-8 text-center"><span className="grid place-items-center w-14 h-14 mx-auto rounded-2xl bg-[var(--accent-soft)] text-2xl">🏪</span><h1 className="text-2xl font-black mt-4">حساب المتجر إلزامي</h1><p className="text-zinc-500 mt-2 text-sm">لإضافة المنتجات واستقبال الطلبات وتقديم العروض، سجّل متجرك. التسجيل غراتي في الإطلاق.</p>{user&&<p className="text-amber-700 bg-amber-50 rounded-2xl p-3 text-sm mt-4">أنت داخل بحساب زبون. سجّل حساب متجر للمتابعة.</p>}<div className="flex gap-2 justify-center mt-6 flex-wrap"><Link href="/auth" className="btn btn-accent">سجّل متجرك</Link><Link href="/explore" className="btn btn-ghost">متابعة التصفح</Link></div></div></div>}
