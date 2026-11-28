import { SiteMenu } from '@/app/components/SiteMenu';

export const dynamic = 'force-dynamic';

function examOrigin(): string | null {
  if (process.env.AGS_EXAM_ENABLED !== 'true') return null;
  try {
    const u = new URL(process.env.AGS_EXAM_ORIGIN ?? '');
    if (u.protocol !== 'https:' || u.username || u.password || u.pathname !== '/' || u.search || u.hash) return null;
    return u.origin;
  } catch { return null; }
}

export default function AgsCografyaPage() {
  const origin = examOrigin();
  return <main className="home">
    <nav className="homeNav"><a href="/" className="homeBrand"><img className="homeBrandLogo" src="/keks-official-2026.webp" width="64" height="96" alt="KEKS Akademi"/></a><SiteMenu/></nav>
    <section style={{maxWidth:1080,margin:'0 auto',padding:'32px 20px'}}>
      <a href="/">← Ana sayfa</a>
      <div className="homeSectionTitle"><span>KEKS AKADEMİ · AGS</span><h1>Coğrafya Deneme Merkezi</h1><p>66 bağımsız deneme · 396 soru · 6 soru / deneme</p></div>
      <div className="homeStats"><div><strong>66</strong><span>deneme</span></div><div><strong>396</strong><span>soru</span></div><div><strong>6</strong><span>her denemede</span></div></div>
      <p>Sonuçlar, açıklamalı çözümler ve soru istatistikleri sınav sonunda açılır. İlk tamamlanan deneme ortak sıralamaya alınır; tekrarlar kişisel alıştırma olarak kaydedilir.</p>
      {!origin && <p role="status" style={{padding:16,border:'1px solid #b97818',borderRadius:12}}>Deneme sunucusu henüz etkin değil. Yayın izinleri ve sunucu bağlantısı tamamlanmadan sorulara erişim açılmaz.</p>}
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:12,marginTop:24}}>
        {Array.from({length:66},(_,i)=>i+1).map(n=>origin
          ? <a key={n} className="homePortalCard" href={origin+'/deneme/'+n}><b>{String(n).padStart(2,'0')}</b><h3>{n}. Deneme</h3><p>6 soru</p><span>Denemeye gir →</span></a>
          : <div key={n} className="homePortalCard" aria-disabled="true"><b>{String(n).padStart(2,'0')}</b><h3>{n}. Deneme</h3><p>6 soru</p><span>Henüz erişime açık değil</span></div>)}
      </div>
    </section>
  </main>;
}
