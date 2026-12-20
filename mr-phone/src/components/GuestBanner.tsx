'use client';
import Link from 'next/link'; import {useApp} from '@/context/AppContext';
export default function GuestBanner(){const {user}=useApp(); if(user) return null;
return <div className="tile tile-soft p-4 flex items-center justify-between gap-3 flex-wrap text-sm"><p className="font-bold text-[#1b2470]">تتصفح كضيف. الحساب اختياري، وهو يحفظ مفضلتك وطلباتك على كل أجهزتك.</p><Link href="/auth" className="btn btn-ink !py-2">إنشاء حساب مجانا</Link></div>}
