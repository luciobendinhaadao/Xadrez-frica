"use client";
import Link from "next/link";
export function BottomNav({locale}:{locale:string}){return <nav style={{position:"fixed",bottom:0,left:0,right:0,background:"white",borderTop:"1px solid #e5ebe7",display:"flex",justifyContent:"space-around",padding:"12px 4px",fontSize:12,fontWeight:700,zIndex:20}}><Link href={`/${locale}`}>Início</Link><Link href={`/${locale}/feed`}>Feed</Link><Link href={`/${locale}/tournaments`}>Torneios</Link><Link href={`/${locale}/profile`}>Perfil</Link></nav>;}
