import Link from 'next/link';
import {CATEGORIES,DEMO_PRODUCTS,DEMO_REQUESTS,DEMO_STORES} from '@/lib/demo-data';
import ProductCard from '@/components/ProductCard'; import Counter from '@/components/Counter'; import Spot from '@/components/Spot'; import {formatDZD} from '@/lib/format';
const rv=(i:number)=>({['--i' as any]:i});
const Head=({t,href,l}:{t:string;href?:string;l?:string})=><div className="flex items-end justify-between mb-4 mt-14"><h2 className="text-2xl md:text-3xl font-black tracking-tight">{t}</h2>{href&&<Link href={href} className="text-sm font-bold text-[var(--accent)] hover:underline">{l} ←</Link>}</div>;
const FEED=['عرض جديد: Phone DZ بـ 148,000 DZD على طلب PC Gaming','تم قبول عرض Tech House على طلب iPhone 13','متجر Game Zone أضاف PS5 Slim','طلب جديد: MacBook Air M2 بميزانية 190,000 DZD','Phone DZ حصل على شارة متجر موثّق','4 عروض جديدة على طلب إصلاح شاشة'];
export default function Home(){
const p=DEMO_PRODUCTS; const big=p[0]; const rest=p.slice(1,5); const tail=p.slice(5);
const catImg=(slug:string)=>p.find(x=>x.category===slug)?.image;
return <div className="pt-6">
<section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
<Spot className="rv tile tile-dark lg:col-span-8 lg:row-span-2 p-7 md:p-12 min-h-[440px] flex flex-col justify-end"><div style={rv(0)}/>
<div className="hidden md:block absolute left-10 top-10 w-44 rotate-[7deg] float" style={{['--r' as any]:'7deg'}}><div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-zinc-800"><img src={p[3].image} alt="" className="w-full h-36 object-cover"/><div className="p-3 text-sm font-bold">{p[3].title.slice(0,18)}<div className="text-blue-300">{formatDZD(p[3].price)}</div></div></div></div>
<div className="hidden md:block absolute left-48 top-44 w-40 -rotate-[6deg] float2" style={{['--r' as any]:'-6deg'}}><div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-zinc-800"><img src={p[2].image} alt="" className="w-full h-28 object-cover"/><div className="p-3 text-sm font-bold">Sony XM5<div className="text-blue-300">{formatDZD(p[2].price)}</div></div></div></div>
<div className="relative"><span className="chip"><i className="dot-live"/> تصفح بدون حساب • الإطلاق غراتي</span>
<h1 className="text-4xl md:text-6xl font-black leading-[1.1] mt-5 tracking-tight">كل التكنولوجيا.<br/><span className="text-blue-400">في سوق ذكي واحد.</span></h1>
<p className="text-zinc-400 mt-4 max-w-md text-base md:text-lg">قارن الأسعار، انشر طلبك، واستقبل عروض المتاجر الموثوقة في كل الولايات.</p>
<div className="flex gap-3 mt-7 flex-wrap"><Link href="/explore" className="btn btn-white">تسوّق الآن</Link><Link href="/request/new" className="btn btn-accent">+ انشر طلبك</Link></div></div></Spot>
<Link href="/request/new" className="rv tile tile-accent lg:col-span-4 p-7 group flex flex-col justify-between min-h-[210px]" style={rv(2)}><div><p className="text-2xl font-black leading-snug">ما لقيتش اللي تحوس عليه؟</p><p className="text-blue-100 mt-2 text-sm">انشر طلبك غراتي واستقبل عروض المتاجر.</p></div><div className="flex items-center justify-between"><span className="chip"><i className="dot-live"/> <Counter to={342}/> طلب نشط</span><span className="arrow text-2xl">←</span></div></Link>
<div className="rv tile lg:col-span-4 p-7 grid grid-cols-3 gap-2 text-center items-center" style={rv(3)}>{[['متجر',128],['منتج',2412],['عرض',918]].map(([l,v])=><div key={l as string}><p className="text-2xl md:text-3xl font-black"><Counter to={v as number}/></p><p className="text-xs text-zinc-500 mt-1">{l}</p></div>)}</div>
</section>
<div className="rv tile mt-4 py-3 overflow-hidden" style={rv(4)}><div className="marquee text-sm font-bold">{[...FEED,...FEED].map((f,i)=><span key={i} className="flex items-center gap-2 bg-zinc-100 rounded-full px-4 py-2 whitespace-nowrap"><i className="dot-live"/>{f}</span>)}</div></div>

<Head t="الأقسام" href="/explore" l="كل المنتجات"/>
<section className="grid grid-cols-2 md:grid-cols-6 gap-4">{CATEGORIES.map((c,i)=>{const big=i<2;return <Link key={c.slug} href={`/explore?cat=${c.slug}`} style={rv(i)} className={`rv tile tile-hover group relative overflow-hidden ${big?'col-span-2 md:col-span-3 min-h-[170px] p-6':'p-5'}`}>
{big&&<img src={catImg(c.slug)} alt="" className="absolute left-0 top-0 h-full w-1/2 object-cover opacity-90 transition duration-700 group-hover:scale-105 [mask-image:linear-gradient(to_right,black,transparent)]"/>}
<div className="relative"><span className={`grid place-items-center rounded-2xl bg-[var(--accent-soft)] ${big?'w-14 h-14 text-3xl':'w-11 h-11 text-2xl'}`}>{c.icon}</span><p className={`font-black mt-4 ${big?'text-2xl':'text-base'}`}>{c.ar}</p><p className="text-xs text-zinc-500 mt-1 flex items-center gap-1">تصفح <span className="arrow">←</span></p></div></Link>})}</section>

<Head t="العروض المميزة" href="/explore" l="عرض الكل"/>
<section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
<Link href={`/product/${big.id}`} className="rv tile tile-hover group relative overflow-hidden col-span-2 lg:row-span-2 min-h-[420px]"><img src={big.image} alt={big.title} className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"/><div className="absolute bottom-0 inset-x-0 p-6 text-white"><span className="chip">الأكثر مشاهدة</span><h3 className="text-2xl md:text-3xl font-black mt-3" dir="auto">{big.title}</h3><div className="flex items-baseline gap-3 mt-2"><span className="text-2xl font-black">{formatDZD(big.price)}</span>{big.oldPrice&&<span className="text-sm text-zinc-300 line-through">{formatDZD(big.oldPrice)}</span>}</div></div></Link>
{rest.map((x,i)=><ProductCard key={x.id} p={x} i={i+1}/>)}
{tail.map((x,i)=><ProductCard key={x.id} p={x} i={i+5}/>)}
<Link href="/compare" className="rv tile tile-soft tile-hover group col-span-2 p-7 flex flex-col justify-between min-h-[200px]" style={rv(7)}><div><p className="text-2xl font-black">قارن قبل ما تشري</p><p className="text-zinc-600 mt-1 text-sm">حتى 3 منتجات جنب بعض: السعر، المواصفات، المتجر.</p></div><span className="arrow text-2xl text-[var(--accent)]">←</span></Link>
</section>

<section className="grid grid-cols-1 lg:grid-cols-12 gap-4 mt-14">
<div className="lg:col-span-7"><div className="flex items-end justify-between mb-4"><h2 className="text-2xl md:text-3xl font-black tracking-tight">طلبات العملاء</h2><Link href="/request/new" className="btn btn-ink !py-2">+ طلب جديد</Link></div><div className="grid gap-3">{DEMO_REQUESTS.map((r,i)=><Link key={r.id} href={`/request/${r.id}`} style={rv(i)} className="rv tile tile-hover p-5 block"><div className="flex justify-between gap-3"><p className="font-bold" dir="auto">{r.title}</p><span className="chip !bg-green-100 !text-green-700 shrink-0">{r.offers} عروض</span></div><p className="text-sm text-zinc-500 mt-1">{r.description}</p><p className="text-sm mt-3 font-bold">{formatDZD(r.budget)} <span className="text-zinc-400 font-normal">• كل الولايات</span></p></Link>)}</div></div>
<div className="lg:col-span-5"><h2 className="text-2xl md:text-3xl font-black tracking-tight mb-4">متاجر موثوقة</h2><div className="tile p-2">{DEMO_STORES.map((s,i)=><Link key={s.id} href={`/store/${s.id}`} className="flex items-center gap-3 p-3 rounded-3xl hover:bg-zinc-50 group"><span className="grid place-items-center w-12 h-12 rounded-2xl bg-[var(--ink)] text-white font-black">{s.name[0]}</span><div className="flex-1"><p className="font-bold">{s.name} <span className="text-[var(--accent)] text-xs">✓ موثّق</span></p><p className="text-xs text-zinc-500">{s.products} منتج • ⭐ {s.rating} ({s.reviews})</p></div><span className="arrow text-zinc-400">←</span></Link>)}</div></div>
</section>

<section className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-4">
<Link href="/services" className="rv tile tile-hover group md:col-span-4 p-7 min-h-[220px] flex flex-col justify-between"><span className="grid place-items-center w-12 h-12 rounded-2xl bg-[var(--accent-soft)] text-2xl">🛠</span><div><p className="text-xl font-black">سوق الخدمات</p><p className="text-sm text-zinc-500 mt-1">إصلاح، ترقية، شبكات ودعم تقني بسعر مضبوط.</p></div></Link>
<Spot className="rv tile tile-dark md:col-span-8 p-7 md:p-9 min-h-[220px] flex flex-col md:flex-row md:items-end justify-between gap-5"><div className="relative"><span className="chip">للبائعين</span><p className="text-3xl font-black mt-3">عندك متجر؟ سجّل غراتي.</p><p className="text-zinc-400 mt-1 text-sm">أضف منتجاتك، استقبل طلبات الزبائن، وقدّم عروضك. بدون رسوم في الإطلاق.</p></div><div className="relative flex gap-2 shrink-0"><Link href="/seller" className="btn btn-white">لوحة البائع</Link><Link href="/pricing" className="btn btn-accent">الأسعار</Link></div></Spot>
</section>
</div>}
