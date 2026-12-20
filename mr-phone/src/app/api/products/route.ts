import {NextResponse} from 'next/server'; import {DEMO_PRODUCTS} from '@/lib/demo-data';
export async function GET(req:Request){const q=new URL(req.url).searchParams.get('q')||''; const list=DEMO_PRODUCTS.filter(p=>!q||p.title.toLowerCase().includes(q.toLowerCase())); return NextResponse.json({mode:'demo',count:list.length,data:list})}
