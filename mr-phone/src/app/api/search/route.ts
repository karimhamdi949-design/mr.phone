import {NextResponse} from 'next/server'; import {DEMO_PRODUCTS} from '@/lib/demo-data';
export async function GET(req:Request){const q=new URL(req.url).searchParams.get('q')||''; return NextResponse.json({query:q,internal:DEMO_PRODUCTS.filter(p=>p.title.toLowerCase().includes(q.toLowerCase())).map(p=>({...p,source_type:'internal'})),external:[],sponsored:[]})}
