"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setLoading(true); setError("");
    try {
      const response = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Login gagal.");
      router.replace("/dashboard"); router.refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "Login gagal."); }
    finally { setLoading(false); }
  }

  return <main className="shell"><nav className="topbar"><a className="brand" href="/">KYU<span>RAT</span></a><span className="secure">ADMIN AREA</span></nav><section className="hero login-hero"><div className="eyebrow"><i/> RESTRICTED ACCESS</div><h1>Admin<br/><em>Sign in.</em></h1><p className="intro">Masuk untuk membuka dashboard pengelolaan KYU RAT.</p><form className="panel login-panel" onSubmit={submit}><label className="label" htmlFor="password">ADMIN PASSWORD</label><input id="password" type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Masukkan password" required/><button disabled={loading}>{loading ? "Memeriksa..." : "Masuk dashboard"} <span>↗</span></button>{error && <p className="error" role="alert">{error}</p>}<p className="status">Sesi login berlaku maksimal 8 jam.</p></form></section><footer><span>KYU RAT / 2026</span><span>ADMIN ACCESS</span></footer></main>;
}
