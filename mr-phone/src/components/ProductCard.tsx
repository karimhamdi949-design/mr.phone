'use client';
import Link from 'next/link'; import {useState} from 'react'; import {Product} from '@/lib/types'; import {formatDZD} from '@/lib/format'; import {useApp} from '@/context/AppContext';
export default function ProductCard({p,i=0}:{p:Product;i?:number}){const {wishlist,toggleWishlist,compare,toggleCompare}=useApp(); const [pop,setPop]=useState(false); const wished=wishlist.includes(p.id); const inCompare=compare.includes(p.id);
return <article style={{['--i' as any]:i}} className="rv tile tile-hover group overflow-hidden flex flex-col h-full">
<div className="relative aspect-[4/3] bg-zinc-100 overflow-hidden"><Link href={`/product/${p.id}`} className="block w-full h-full"><img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover transition duration-700 ease-out group-hover:scale-105"/></Link>
{p.oldPrice && <span className="absolute top-3 right-3 bg-[var(--ink)] text-white text-[11px] font-bold px-2.5 py-1 rounded-full">-{Math.round((1-p.price/p.oldPrice)*100)}%</span>}
{p.condition!=='new' && <span className="absolute bottom-3 right-3 bg-white/90 backdrop-blur text-[11px] font-bold px-2.5 py-1 rounded-full">{p.condition==='used'?'مستعمل':'مجدّد'}</span>}
<button aria-label="حفظ" onClick={()=>{toggleWishlist(p.id);setPop(true);setTimeout(()=>setPop(false),450)}} className={`absolute top-3 left-3 grid place-items-center w-9 h-9 rounded-full bg-white/90 backdrop-blur shadow ${pop?'pop':''} ${wished?'text-red-500':'text-zinc-400 hover:text-red-500'}`}>{wished?'♥':'♡'}</button></div>
<div className="p-4 flex flex-col gap-1 flex-1"><p className="text-xs text-zinc-500">{p.storeName} • ⭐ {p.rating}</p>
<Link href={`/product/${p.id}`}><h3 className="font-bold leading-snug line-clamp-2 min-h-[42px]" dir="auto">{p.title}</h3></Link>
<div className="flex items-baseline gap-2 mt-auto pt-2"><span className="font-black text-lg">{formatDZD(p.price)}</span>{p.oldPrice && <span className="text-xs text-zinc-400 line-through">{formatDZD(p.oldPrice)}</span>}</div>
<button onClick={()=>toggleCompare(p.id)} className={`mt-2 w-full py-2 rounded-full text-sm font-bold border ${inCompare?'bg-[var(--accent-soft)] text-[var(--accent)] border-transparent':'border-[var(--line)] hover:border-zinc-400'}`}>{inCompare?'✓ ضمن المقارنة':'⚖ قارن'}</button></div></article>}
