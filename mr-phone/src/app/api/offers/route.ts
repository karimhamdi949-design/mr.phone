import {NextResponse} from 'next/server';
export async function POST(req:Request){const body=await req.json(); if(!body.request_id||!body.price_dzd) return NextResponse.json({error:'request_id and price_dzd required'},{status:400}); return NextResponse.json({ok:true,id:'o'+Date.now(),status:'pending',...body},{status:201})}
