"use client";

import { useEffect, useRef, useState } from "react";

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [status, setStatus] = useState("Belum ada akses");
  const [active, setActive] = useState(false);

  async function startCamera() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setStatus("Browser ini tidak mendukung akses kamera atau halaman bukan HTTPS.");
      return;
    }
    try {
      setStatus("Menunggu izin kamera dari browser…");
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setActive(true);
      setStatus("Kamera aktif pada perangkat ini. Tekan Hentikan untuk mengakhiri akses.");
    } catch (error) {
      setStatus(error instanceof Error && error.name === "NotAllowedError"
        ? "Izin kamera ditolak. Tidak ada akses yang diberikan."
        : "Kamera tidak dapat diakses pada perangkat ini.");
    }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach(track => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setActive(false);
    setStatus("Akses kamera telah dihentikan.");
  }

  useEffect(() => () => streamRef.current?.getTracks().forEach(track => track.stop()), []);

  return (
    <main className="shell">
      <nav className="topbar"><a className="brand" href="/">KYU<span>RAT</span></a><span className="secure">CONSENT-BASED DEMO</span></nav>
      <section className="hero">
        <div className="eyebrow"><i /> DEVICE ACCESS PORTAL</div>
        <h1>Perangkatmu.<br/><em>Kontrolmu.</em></h1>
        <p className="intro">Halaman demo akses perangkat yang transparan. Kamera hanya akan diminta setelah kamu menekan tombol dan menyetujui dialog izin dari browser.</p>
        <div className="panel">
          <div className="panel-head"><div><span className="label">PERMISSION REQUEST</span><h2>Akses kamera</h2></div><span className={active ? "badge live" : "badge"}>{active ? "● ACTIVE" : "○ INACTIVE"}</span></div>
          <p className="panel-copy">Akses digunakan untuk menampilkan pratinjau kamera secara lokal di halaman ini. Tidak ada perekaman atau pengiriman video ke server.</p>
          <div className="preview">{active ? <video ref={videoRef} autoPlay playsInline muted /> : <div className="placeholder"><span className="camera-icon">◉</span><span>Preview kamera belum aktif</span></div>}</div>
          <div className="actions">{!active ? <button onClick={startCamera}>Izinkan & buka kamera <span>↗</span></button> : <button className="stop" onClick={stopCamera}>Hentikan akses <span>×</span></button>}</div>
          <p className="status" role="status">{status}</p>
        </div>
        <div className="notice"><span>ⓘ</span><p>Kamu bisa menolak izin melalui browser. Indikator kamera pada perangkat/browser tetap berlaku. Menutup halaman juga akan menghentikan stream.</p></div>
      </section>
      <footer><span>KYU RAT / 2026</span><span>TRANSPARENCY FIRST</span></footer>
    </main>
  );
}
