'use client';
import Link from 'next/link'; import {useApp} from '@/context/AppContext'; import UniversalSearch from './UniversalSearch'; import Logo from './Logo';
export default function Header(){const {wishlist,compare,user,logout}=useApp();
return <header className="sticky top-3 z-50 px-3"><div className="max-w-7xl mx-auto flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/80 backdrop-blur-xl ps-3 pe-2 py-2 shadow-[0_10px_30px_-14px_rgba(12,12,14,.2)]">
<Link href="/" className="flex items-center gap-2 pe-2 shrink-0"><Logo/></Link>
<div className="flex-1 hidden md:block"><UniversalSearch/></div>
<nav className="flex items-center gap-1 text-sm font-bold ms-auto md:ms-0">
<Link href="/explore" className="hidden lg:block px-3 py-2 rounded-full hover:bg-zinc-100">استكشف</Link>
<Link href="/services" className="hidden lg:block px-3 py-2 rounded-full hover:bg-zinc-100">الخدمات</Link>
<Link href="/compare" className="hidden sm:block px-3 py-2 rounded-full hover:bg-zinc-100">مقارنة <span className="text-[var(--accent)]">{compare.length}</span></Link>
<Link href="/dashboard" className="px-3 py-2 rounded-full hover:bg-zinc-100">♥ <span className="text-[var(--accent)]">{wishlist.length}</span></Link>
<Link href="/request/new" className="btn btn-ink hidden sm:inline-flex">+ اطلب</Link>
{user?<><Link href={user.role==='store'?'/seller':'/dashboard'} className="btn btn-ghost !py-2 max-w-[9rem] truncate">{user.role==='store'?'🏪 ':''}{user.name}</Link><button onClick={logout} className="px-2 text-xs text-zinc-500 hover:text-red-600" aria-label="خروج">خروج</button></>:<Link href="/auth" className="btn btn-accent">دخول</Link>}</nav></div>
<div className="md:hidden pt-2"><UniversalSearch/></div></header>}
