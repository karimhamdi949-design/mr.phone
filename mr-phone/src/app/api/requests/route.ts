import {NextResponse} from 'next/server'; import {DEMO_REQUESTS} from '@/lib/demo-data';
export async function GET(){return NextResponse.json({mode:'demo',data:DEMO_REQUESTS})}
export async function POST(req:Request){const body=await req.json(); if(!body.title||!body.budget_max) return NextResponse.json({error:'title and budget_max required'},{status:400}); return NextResponse.json({ok:true,id:'r'+Date.now(),...body},{status:201})}
