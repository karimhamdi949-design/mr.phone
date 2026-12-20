'use client';
import {useEffect,useState} from 'react';
export default function Counter({to,suffix=''}:{to:number;suffix?:string}){
const [n,setN]=useState(0);
useEffect(()=>{let raf=0;const t0=performance.now();const d=1400;const tick=(t:number)=>{const p=Math.min(1,(t-t0)/d);setN(Math.round(to*(1-Math.pow(1-p,3))));if(p<1)raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)},[to]);
return <span className="tabular-nums" dir="ltr">{n.toLocaleString('en-US')}{suffix}</span>}
