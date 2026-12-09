import Link from "next/link";
export default async function Login({params}:{params:Promise<{locale:string}>}){const {locale}=await params;return <main className="container" style={{maxWidth:480,padding:"40px 0"}}><h1>Bem-vindo de volta</h1><p className="muted">A autenticação será ligada ao Supabase.</p><Link className="btn" href={`/${locale}/register`}>Criar conta</Link></main>;}
