 "use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const [email,setEmail] = useState(""); const [password,setPassword] = useState("");
  const [message,setMessage] = useState(""); const [busy,setBusy] = useState(false);
  async function submit(e:FormEvent) {
    e.preventDefault(); setMessage("");
    if (!supabase) { setMessage("Connect Supabase by adding the environment variables in .env.local."); return; }
    setBusy(true);
    const {error} = await supabase.auth.signInWithPassword({email,password});
    setBusy(false);
    setMessage(error ? error.message : "Signed in. Your portal dashboard is the next setup step.");
  }
  return <main className="auth-shell"><Link href="/" className="brand"><span className="brand-mark">FJ</span><span>Freelancer <b>Jakaria</b></span></Link><form className="auth-card" onSubmit={submit}><div className="eyebrow">CLIENT WORKSPACE</div><h1>Welcome back.</h1><p>Sign in to view your projects, files and updates.</p><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required autoComplete="current-password"/></label><button className="btn full" disabled={busy}>{busy?"Signing in…":"Sign in"}</button>{message&&<p className="notice" role="status">{message}</p>}<small>Client accounts are created by the site administrator in this starter build.</small><Link href="/" className="back">← Back to website</Link></form></main>;
}