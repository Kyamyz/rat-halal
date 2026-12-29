import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import LogoutButton from "./logout-button";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  if (!(await isAdmin())) redirect("/admin");
  return <main className="shell"><nav className="topbar"><a className="brand" href="/">KYU<span>RAT</span></a><div className="dash-nav"><span className="secure">ADMIN DASHBOARD</span><LogoutButton/></div></nav><section className="hero"><div className="eyebrow"><i/> CONTROL CENTER</div><h1>Admin<br/><em>Dashboard.</em></h1><p className="intro">Panel admin KYU RAT. Akses perangkat tetap harus dimulai oleh pemilik perangkat melalui halaman persetujuan.</p><div className="dash-grid"><article className="panel stat-card"><span className="label">SYSTEM</span><h2>Online</h2><p className="panel-copy">Dashboard berjalan dan sesi admin aktif.</p></article><article className="panel stat-card"><span className="label">DEVICE PERMISSION</span><h2>Consent required</h2><p className="panel-copy">Tidak ada akses kamera jarak jauh atau diam-diam.</p></article></div><div className="notice"><span>ⓘ</span><p>Versi awal dashboard ini hanya menyediakan status sistem dan pengelolaan sesi admin. Kamera hanya aktif dari halaman utama setelah pengguna menekan tombol dan menyetujui izin browser.</p></div></section><footer><span>KYU RAT / 2026</span><span>TRANSPARENCY FIRST</span></footer></main>;
}
