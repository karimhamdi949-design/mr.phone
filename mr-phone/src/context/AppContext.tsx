'use client';
import {createContext,useContext,useEffect,useState,ReactNode} from 'react';
import {Product,TechRequest} from '@/lib/types';
import {DEMO_PRODUCTS,DEMO_REQUESTS} from '@/lib/demo-data';
export type User={name:string;email:string;role:'customer'|'store';phone?:string}|null;
type Ctx={user:User;login:(u:NonNullable<User>)=>void;logout:()=>void;wishlist:string[];toggleWishlist:(id:string)=>void;compare:string[];toggleCompare:(id:string)=>void;products:Product[];requests:TechRequest[];addRequest:(r:any)=>void;searchQuery:string;setSearchQuery:(q:string)=>void};
const AppCtx=createContext<Ctx>(null as any);
export const useApp=()=>useContext(AppCtx);
function safeRead(k:string,f:any){try{const v=localStorage.getItem(k);return v?JSON.parse(v):f}catch{return f}}
export function AppProvider({children}:{children:ReactNode}){
const [user,setUser]=useState<User>(null); const [wishlist,setWishlist]=useState<string[]>([]); const [compare,setCompare]=useState<string[]>([]); const [requests,setRequests]=useState<TechRequest[]>(DEMO_REQUESTS); const [searchQuery,setSearchQuery]=useState('');
useEffect(()=>{setUser(safeRead('mr-user',null));setWishlist(safeRead('mr-wishlist',[]));setCompare(safeRead('mr-compare',[]));setRequests(safeRead('mr-requests',DEMO_REQUESTS))},[]);
useEffect(()=>{localStorage.setItem('mr-wishlist',JSON.stringify(wishlist))},[wishlist]);
useEffect(()=>{localStorage.setItem('mr-compare',JSON.stringify(compare))},[compare]);
useEffect(()=>{localStorage.setItem('mr-requests',JSON.stringify(requests))},[requests]);
const login=(u:NonNullable<User>)=>{setUser(u);try{localStorage.setItem('mr-user',JSON.stringify(u))}catch{}}; const logout=()=>{setUser(null);try{localStorage.removeItem('mr-user')}catch{}};
const toggleWishlist=(id:string)=>setWishlist(p=>p.includes(id)?p.filter(x=>x!==id):[...p,id]);
const toggleCompare=(id:string)=>setCompare(p=>p.includes(id)?p.filter(x=>x!==id):p.length>=3?p:[...p,id]);
const addRequest=(r:any)=>setRequests(p=>[{...r,id:'r'+Date.now(),offers:0,status:'open',createdAt:new Date().toISOString().slice(0,10)},...p]);
return <AppCtx.Provider value={{user,login,logout,wishlist,toggleWishlist,compare,toggleCompare,products:DEMO_PRODUCTS,requests,addRequest,searchQuery,setSearchQuery}}>{children}</AppCtx.Provider>}
