'use client'
import{useState}from'react'
const T=['Mesin pernah dibuka di luar service center resmi.','Terjadi kesalahan pemakaian atau voltage.','Mesin telah dimodifikasi.','Kerusakan akibat terjatuh atau benturan.','Potongan kartu garansi tidak dibawa.']
const G=[{n:'Garansi 1 — Bulan 1–3',d:<>1× penggantian spare part <b>gratis</b>.</>},{n:'Garansi 2 — Bulan 4–24',d:<>Diskon spare part <b>60%</b>, bisa berkali-kali.</>,o:1}]
const V=()=><svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="2.5"><polyline points="1.5,6 4.5,9.5 10.5,2.5"/></svg>
export default function Page(){
  const[ok,setOk]=useState(false),[m,setM]=useState(false)
  return<>
    <div className="wrap">
      <div className="brand">Lazar<b>o</b> Professional</div>
      <h1 className="title">GARANSI <span>2</span><br/>TAHUN</h1>
      <p className="sub">Syarat &amp; ketentuan garansi resmi mesin Lazaro.</p>
      <div className="card"><div className="card-scroll">
        <div className="lbl">Garansi Tidak Berlaku Untuk</div>
        <ul className="pts"><li>Aksesori dan barang habis pakai (kabel las, selang, dll).</li></ul>
        <hr className="sep"/>
        <div className="lbl">Garansi Ditolak Apabila</div>
        <ul className="pts">{T.map(t=><li key={t}>{t}</li>)}</ul>
        <hr className="sep"/>
        <div className="lbl">Periode Garansi</div>
        {G.map(({n,d,o})=><div key={n} className={`tier${o?' o':''}`}><div className="tier-name">{n}</div><div className="tier-desc">{d}</div></div>)}
        <hr className="sep"/>
        <ul className="pts">
          <li>Biaya pengiriman service ditanggung pemakai.</li>
          <li>Kartu garansi dikembalikan maks. <b style={{color:'var(--hi)'}}>10 hari</b> setelah beli.</li>
        </ul>
        <hr className="konf-divider"/>
        <div className="konf-label">✅ Konfirmasi Persetujuan</div>
        <div className={`chk${ok?' on':''}`} onClick={()=>setOk(v=>!v)}>
          <div className="chk-box">{ok&&<V/>}</div>
          <span className="chk-txt">Saya telah membaca &amp; menyetujui syarat garansi 2 tahun</span>
        </div>
        <button className="btn" disabled={!ok} onClick={()=>ok&&setM(true)}>Konfirmasi &amp; Lanjutkan →</button>
      </div></div>
    </div>
    {m&&<div className="modal" onClick={e=>e.target===e.currentTarget&&setM(false)}>
      <div className="mbox">
        <div className="mbox-icon">✅</div>
        <h3>Garansi Dikonfirmasi!</h3>
        <p>Anda telah menyetujui syarat &amp; ketentuan.<br/>Silakan lanjutkan mengisi formulir garansi.</p>
        <button className="btn" onClick={()=>{setM(false);setTimeout(()=>window.close(),300)}}>📋 Isi Form Garansi</button>
        <button className="btn-ghost" onClick={()=>setM(false)}>Tutup</button>
      </div>
    </div>}
  </>
}
