'use client';

import { useEffect, useState } from 'react';

/**
 * MAQUETTES (30/11, non publiées) : trois façons de mettre l'extension en
 * avant dès le premier écran de l'accueil, sans prendre le dessus sur la
 * construction neuve. Choix par l'adresse : /?hero=v1 | v2 | v3.
 */


const CSS = `
/* V5 — carte claire verticale, bord droit (colonne WhatsApp), contour doré animé */
@keyframes hxTour{to{--hx-a:360deg}}
@property --hx-a{syntax:'<angle>';inherits:false;initial-value:0deg;}
@keyframes hxReflet{0%,70%{transform:translateX(-120%) skewX(-20deg)}100%{transform:translateX(320%) skewX(-20deg)}}
.hx-lang{position:absolute;right:clamp(16px,2vw,28px);top:50%;transform:translateY(-50%);z-index:7;width:clamp(210px,16vw,250px);padding:3px;border:0;border-radius:16px;background:conic-gradient(from var(--hx-a),#7a6440,#E8CF9A,#C7A66E,#fff3d6,#C7A66E,#7a6440);animation:hxTour 6s linear infinite;color:#111412;cursor:pointer;font:inherit;text-align:left;box-shadow:0 30px 60px -20px rgba(0,0,0,.9),0 0 34px -6px rgba(212,181,126,.55);transition:transform .35s cubic-bezier(.16,.84,.44,1),box-shadow .35s;}
.hx-lang-in{position:relative;display:flex;flex-direction:column;border-radius:13px;overflow:hidden;background:#FBF8F1;}
.hx-lang-img{position:relative;display:block;height:clamp(190px,24vh,250px);overflow:hidden;}
.hx-lang-img img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .7s cubic-bezier(.16,.84,.44,1);}
.hx-lang-img::after{content:"";position:absolute;top:0;bottom:0;left:0;width:35%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent);animation:hxReflet 5s ease-in-out infinite;}
.hx-lang-badge{position:absolute;top:12px;left:12px;padding:6px 10px;border-radius:100px;background:rgba(17,20,18,.78);color:#E8CF9A;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;}
.hx-lang-txt{display:block;padding:16px 18px 6px;font-family:'Cormorant Garamond',serif;font-size:clamp(24px,1.9vw,30px);line-height:1.05;color:#111412;}
.hx-lang-sous{display:block;padding:0 18px 14px;font-size:13px;line-height:1.45;color:#5F6862;}
.hx-lang-fl{display:flex;align-items:center;justify-content:space-between;margin:0 12px 12px;padding:12px 14px;border-radius:100px;background:linear-gradient(180deg,#3E7A62,#2E5A49);color:#fff;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;box-shadow:inset 0 1px 0 rgba(255,255,255,.25);}
.hx-lang:hover{transform:translateY(-50%) translateX(-6px) scale(1.02);box-shadow:0 36px 70px -20px rgba(0,0,0,.95),0 0 48px -4px rgba(212,181,126,.8);}
.hx-lang:hover .hx-lang-img img{transform:scale(1.07);}
@media(prefers-reduced-motion:reduce){.hx-lang{animation:none}.hx-lang-img::after{display:none}}
@media(max-width:900px){
  .hx-lang{position:relative;right:auto;top:auto;transform:none;margin:-84px auto 22px;width:calc(100% - 40px);max-width:420px;}
  .hx-lang:hover{transform:none;}
  .hx-lang-in{flex-direction:row;align-items:stretch;}
  .hx-lang-img{width:118px;height:auto;flex:none;}
  .hx-lang-corps{flex:1;display:flex;flex-direction:column;justify-content:center;}
  .hx-lang-txt{padding:12px 14px 4px;font-size:22px;}
  .hx-lang-sous{display:none;}
  .hx-lang-fl{margin:4px 12px 12px;padding:9px 12px;font-size:11px;}
  .hx-lang-badge{display:none;}
}
.hx-switch{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:250;display:flex;align-items:center;gap:6px;padding:6px;border-radius:100px;background:#111412;border:1px solid #C7A66E;box-shadow:0 18px 40px -12px rgba(0,0,0,.7);font:700 13px 'Manrope',system-ui,sans-serif;color:#F7F7F4;}
.hx-switch span{min-width:150px;text-align:center;letter-spacing:.04em;}
.hx-switch button{width:44px;height:44px;border-radius:50%;border:0;cursor:pointer;background:linear-gradient(180deg,#D4B57E,#C7A66E);color:#111412;font-size:26px;line-height:1;}
.hx-switch button:hover{filter:brightness(1.08);}
/* V1 */
.hx-carte{position:absolute;color:#F7F7F4;right:clamp(20px,4vw,56px);bottom:clamp(96px,11vh,130px);z-index:5;display:flex;align-items:center;gap:14px;width:min(360px,40vw);padding:10px 16px 10px 10px;border-radius:16px;text-decoration:none;color:#F7F7F4;background:rgba(17,20,18,.55);border:1px solid rgba(199,166,110,.7);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 24px 50px -20px rgba(0,0,0,.8);transition:transform .3s cubic-bezier(.16,.84,.44,1),border-color .3s,background .3s;}
.hx-carte{font:inherit;text-align:left;cursor:pointer;}
.hx-carte:hover{transform:translateY(-4px);border-color:#E3C68F;background:rgba(17,20,18,.42);box-shadow:0 26px 54px -20px rgba(0,0,0,.85),0 0 0 4px rgba(199,166,110,.22);}
.hx-carte:hover .hx-titre,.hx-carte:hover .hx-lien{color:#FFFFFF;}
.hx-carte img{transition:transform .5s;}
.hx-carte:hover img{transform:scale(1.06);}
.hx-carte img{width:92px;height:92px;object-fit:cover;border-radius:10px;flex:none;}
.hx-carte-txt{display:flex;flex-direction:column;gap:4px;}
.hx-sur{font-size:10.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#D3B27A;}
.hx-titre{font-family:'Cormorant Garamond',serif;font-size:26px;line-height:1.05;}
.hx-lien{font-size:13px;color:rgba(247,247,244,.8);}
@media(max-width:900px){
  .hx-carte{position:relative;right:auto;bottom:auto;margin:-80px auto 24px;width:calc(100% - 40px);max-width:420px;}
  .hx-carte img{width:72px;height:72px;}
  .hx-titre{font-size:22px;}
}
/* V2 */
html[data-hero="v2"] .me-hero [data-hero-col]{margin-left:0!important;margin-right:30%!important;width:70%!important;max-width:none!important;transition:margin .5s cubic-bezier(.16,.84,.44,1),width .5s cubic-bezier(.16,.84,.44,1);}
html[data-hero="v2"] .me-hero-bar{padding-right:calc(30% + 24px);}
.hx-panneau{position:absolute;top:0;right:0;bottom:0;width:30%;z-index:4;overflow:hidden;text-decoration:none;color:#F7F7F4;border-left:1px solid rgba(199,166,110,.6);transition:width .55s cubic-bezier(.16,.84,.44,1);}
.hx-panneau:hover{width:40%;}
html[data-hero="v2"] .me-hero:has(.hx-panneau:hover) [data-hero-col]{margin-right:40%!important;width:60%!important;}
.hx-panneau img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.05);transition:transform .8s;}
.hx-panneau:hover img{transform:scale(1);}
.hx-panneau-voile{position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,13,12,.30) 0%,rgba(11,13,12,.62) 45%,rgba(11,13,12,.92) 100%);}
.hx-panneau-txt{position:absolute;left:clamp(20px,2.4vw,40px);right:clamp(20px,2.4vw,40px);bottom:clamp(110px,14vh,150px);display:flex;flex-direction:column;gap:12px;}
.hx-titre-grand{font-family:'Cormorant Garamond',serif;font-size:clamp(34px,3.4vw,52px);line-height:1;}
.hx-p{font-size:14px;line-height:1.6;color:rgba(247,247,244,.82);max-width:36ch;}
.hx-bouton{align-self:flex-start;margin-top:6px;padding:13px 22px;border-radius:100px;border:1px solid rgba(199,166,110,.9);background:rgba(17,20,18,.4);font-size:13.5px;font-weight:600;}
@media(max-width:900px){
  html[data-hero="v2"] .me-hero [data-hero-col]{margin-right:auto!important;width:100%!important;}
  html[data-hero="v2"] .me-hero-bar{padding-right:clamp(20px,5vw,64px);}
  .hx-panneau{position:relative;width:100%;height:320px;border-left:0;border-top:1px solid rgba(199,166,110,.6);}
  .hx-panneau:hover{width:100%;}
  .hx-panneau-txt{bottom:24px;}
}
/* V3 */
.hx-bascule{position:absolute;top:clamp(96px,13vh,130px);left:50%;transform:translateX(-50%);z-index:8;display:flex;padding:5px;border-radius:100px;background:rgba(17,20,18,.45);border:1px solid rgba(199,166,110,.7);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);}
.hx-bascule button{border:0;cursor:pointer;padding:11px 26px;border-radius:100px;background:transparent;color:#F7F7F4;font:600 13px 'Manrope',system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;transition:background .3s,color .3s;}
.hx-bascule button.on{background:linear-gradient(180deg,#3E7A62,#2E5A49);box-shadow:inset 0 1px 0 rgba(255,255,255,.25);}
html[data-hero="v3"] .me-hero [data-hero-col],html[data-hero="v4"] .me-hero [data-hero-col]{padding-top:clamp(160px,19vh,200px)!important;}
html[data-hero="v4"] .hx-carte{z-index:7;}
.hx-ext{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;text-align:center;color:#fff;}
.hx-ext img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
.hx-ext-voile{position:absolute;inset:0;background:rgba(11,13,12,.45);}
.hx-ext-txt{position:relative;max-width:900px;padding:0 24px;margin-top:60px;}
.hx-ext-h{margin:18px 0 0;font-family:'Cormorant Garamond',serif;font-weight:300;font-size:clamp(40px,6vw,88px);line-height:1.04;}
.hx-ext-h em{color:#E8D4A8;}
.hx-ext-txt p{margin:22px auto 0;max-width:50ch;font-size:16px;color:rgba(247,247,244,.85);}
.hx-ext-btn{display:inline-flex;margin-top:28px;padding:16px 34px;border-radius:100px;text-decoration:none;font-weight:600;font-size:14px;}
`;

const SERIF = "'Cormorant Garamond',serif";
const PHOTO = '/extension/extension-cube-blanc-jardin.webp';
const LIEN = '/renovation-extension';

const VERSIONS = [
  { id: 'v5', nom: 'V5 · Carte à droite' },
  { id: 'v4', nom: 'V4 · 2 choix + carte' },
  { id: 'v3', nom: 'V3 · 2 choix' },
  { id: 'v1', nom: 'V1 · Carte' },
  { id: 'v2', nom: 'V2 · Panneau' },
  { id: '', nom: 'Actuelle (sans)' },
];

/** Préview et poste local seulement : jamais sur le vrai site. */
function estPreview() {
  const h = window.location.hostname;
  return h.includes('deploy-preview') || h === 'localhost' || h === '127.0.0.1';
}

/** V1 — carte « Agrandir » posée en bas à droite du premier écran. */
function V1() {
  return (
    <a href={LIEN} className="hx-carte" aria-label="Agrandir votre maison : découvrir l'extension">
      <img src={PHOTO} alt="" width={1280} height={720} />
      <span className="hx-carte-txt">
        <span className="hx-sur">Extension · Meximieux et alentours</span>
        <span className="hx-titre">Agrandir votre maison ?</span>
        <span className="hx-lien">Une pièce en plus, sans déménager →</span>
      </span>
    </a>
  );
}

/** V2 — panneau « Agrandir » à droite (≈ 30 %), qui grandit au survol. */
function V2() {
  return (
    <a href={LIEN} className="hx-panneau" aria-label="Agrandir votre maison : découvrir l'extension">
      <img src={PHOTO} alt="" width={1280} height={720} />
      <span className="hx-panneau-voile" />
      <span className="hx-panneau-txt">
        <span className="hx-sur">Vous avez déjà une maison ?</span>
        <span className="hx-titre-grand">Agrandissez-la.</span>
        <span className="hx-p">Extension brique, béton cellulaire ou bois. Démarches d’urbanisme comprises.</span>
        <span className="hx-bouton">Découvrir l’extension →</span>
      </span>
    </a>
  );
}

/** V3 — interrupteur « Construire | Agrandir » qui change le premier écran. */
function V3() {
  const [ext, setExt] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle('hx-mode-ext', ext);
  }, [ext]);
  return (
    <>
      <div className="hx-bascule" role="tablist" aria-label="Votre projet">
        <button role="tab" aria-selected={!ext} className={!ext ? 'on' : ''} onClick={() => setExt(false)}>Construire</button>
        <button role="tab" aria-selected={ext} className={ext ? 'on' : ''} onClick={() => setExt(true)}>Agrandir</button>
      </div>
      {ext && (
        <div className="hx-ext">
          <img src={PHOTO} alt="" width={1280} height={720} />
          <span className="hx-ext-voile" />
          <div className="hx-ext-txt">
            <div style={{ fontFamily: SERIF, color: '#D3B27A', letterSpacing: '0.34em', fontSize: 'clamp(15px,2vw,24px)' }}>MAISONS D’EXCELLENCE</div>
            <h2 className="hx-ext-h">Votre maison, agrandie avec <em>Exigence.</em></h2>
            <p>Extension autour de Meximieux, Bourg-en-Bresse et Ambérieu : une pièce en plus, sans déménager.</p>
            <a href={LIEN} className="me-btn me-cta hx-ext-btn">Découvrir l’extension</a>
          </div>
        </div>
      )}
    </>
  );
}


/** V5 — languette verticale sur le bord droit (alignée sur WhatsApp), qui bascule le premier écran. */
function V5() {
  const [ext, setExt] = useState(false);
  return (
    <>
      {ext && (
        <div className="hx-ext">
          <img src={PHOTO} alt="" width={1280} height={720} />
          <span className="hx-ext-voile" />
          <div className="hx-ext-txt">
            <div style={{ fontFamily: SERIF, color: '#D3B27A', letterSpacing: '0.34em', fontSize: 'clamp(15px,2vw,24px)' }}>MAISONS D’EXCELLENCE</div>
            <h2 className="hx-ext-h">Votre maison, agrandie avec <em>Exigence.</em></h2>
            <p>Extension autour de Meximieux, Bourg-en-Bresse et Ambérieu : une pièce en plus, sans déménager.</p>
            <a href={LIEN} className="me-btn me-cta hx-ext-btn">Découvrir l’extension</a>
          </div>
        </div>
      )}
      <button type="button" className="hx-lang" onClick={() => setExt(!ext)} aria-label={ext ? 'Revenir à la construction neuve' : 'Voir l’extension'}>
        <span className="hx-lang-in">
          <span className="hx-lang-img">
            <img src={ext ? '/photos/maison-meximieux-etage-garage.webp' : PHOTO} alt="" width={1280} height={720} />
            <span className="hx-lang-badge">{ext ? 'Maison neuve' : 'Extension'}</span>
          </span>
          <span className="hx-lang-corps">
            <span className="hx-lang-txt">{ext ? 'Construire votre maison ?' : 'Agrandir votre maison ?'}</span>
            <span className="hx-lang-sous">{ext ? 'Plans sur-mesure, CCMI à prix ferme.' : 'Une pièce en plus, sans déménager. Meximieux et alentours.'}</span>
            <span className="hx-lang-fl">{ext ? 'Voir le neuf' : 'Voir l’extension'} <span aria-hidden="true">{ext ? '←' : '→'}</span></span>
          </span>
        </span>
      </button>
    </>
  );
}

/** V4 — interrupteur « Construire | Agrandir » + carte qui bascule vers l'autre univers. */
function V4() {
  const [ext, setExt] = useState(false);
  return (
    <>
      <div className="hx-bascule" role="tablist" aria-label="Votre projet">
        <button role="tab" aria-selected={!ext} className={!ext ? 'on' : ''} onClick={() => setExt(false)}>Construire</button>
        <button role="tab" aria-selected={ext} className={ext ? 'on' : ''} onClick={() => setExt(true)}>Agrandir</button>
      </div>
      {ext && (
        <div className="hx-ext">
          <img src={PHOTO} alt="" width={1280} height={720} />
          <span className="hx-ext-voile" />
          <div className="hx-ext-txt">
            <div style={{ fontFamily: SERIF, color: '#D3B27A', letterSpacing: '0.34em', fontSize: 'clamp(15px,2vw,24px)' }}>MAISONS D’EXCELLENCE</div>
            <h2 className="hx-ext-h">Votre maison, agrandie avec <em>Exigence.</em></h2>
            <p>Extension autour de Meximieux, Bourg-en-Bresse et Ambérieu : une pièce en plus, sans déménager.</p>
            <a href={LIEN} className="me-btn me-cta hx-ext-btn">Découvrir l’extension</a>
          </div>
        </div>
      )}
      <button type="button" className="hx-carte" onClick={() => setExt(!ext)} aria-label={ext ? 'Revenir à la construction neuve' : 'Voir l’extension'}>
        <img src={ext ? '/photos/maison-meximieux-etage-garage.webp' : PHOTO} alt="" width={1280} height={720} />
        <span className="hx-carte-txt">
          <span className="hx-sur">{ext ? 'Maison neuve · CCMI' : 'Extension · Meximieux et alentours'}</span>
          <span className="hx-titre">{ext ? 'Construire votre maison ?' : 'Agrandir votre maison ?'}</span>
          <span className="hx-lien">{ext ? 'Plans sur-mesure, prix ferme →' : 'Une pièce en plus, sans déménager →'}</span>
        </span>
      </button>
    </>
  );
}

export default function HeroExtension() {
  const [v, setV] = useState<string | null>(null);
  const [actif, setActif] = useState(false);
  const [enHaut, setEnHaut] = useState(true);
  useEffect(() => {
    const maj = () => setEnHaut(window.scrollY < window.innerHeight * 0.7);
    maj();
    window.addEventListener('scroll', maj, { passive: true });
    return () => window.removeEventListener('scroll', maj);
  }, []);
  useEffect(() => {
    if (!estPreview()) return;
    setActif(true);
    const q = new URLSearchParams(window.location.search).get('hero');
    setV(q ?? 'v5');
  }, []);
  useEffect(() => {
    if (v) document.documentElement.dataset.hero = v;
    else delete document.documentElement.dataset.hero;
    document.documentElement.classList.remove('hx-mode-ext');
  }, [v]);
  if (!actif) return null;
  const i = Math.max(0, VERSIONS.findIndex((x) => x.id === (v ?? '')));
  const aller = (d: number) => setV(VERSIONS[(i + d + VERSIONS.length) % VERSIONS.length].id || '');
  const corps = v === 'v5' ? <V5 key="v5" /> : v === 'v4' ? <V4 key="v4" /> : v === 'v1' ? <V1 /> : v === 'v2' ? <V2 /> : v === 'v3' ? <V3 key="v3" /> : null;
  return (
    <>
      <style>{CSS}</style>
      {corps}
      {enHaut && <div className="hx-switch" role="group" aria-label="Choisir la version (préview seulement)">
        <button type="button" onClick={() => aller(-1)} aria-label="Version précédente">‹</button>
        <span>{VERSIONS[i].nom}</span>
        <button type="button" onClick={() => aller(1)} aria-label="Version suivante">›</button>
      </div>}
    </>
  );
}
