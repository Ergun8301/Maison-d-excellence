'use client';

/**
 * Accueil, premier écran : carte « Agrandir votre maison ? » sur le bord droit
 * (colonne du bouton WhatsApp). Un clic mène à la page Extension.
 * Choisie par Ergun le 30/11 après comparaison de 5 versions sur la préview.
 * Téléphone : bandeau horizontal sous les boutons du premier écran.
 */

const CSS = `
/* V5 — carte claire verticale, bord droit (colonne WhatsApp), contour doré animé */
@keyframes hxTour{to{--hx-a:360deg}}
@property --hx-a{syntax:'<angle>';inherits:false;initial-value:0deg;}
@keyframes hxReflet{0%,70%{transform:translateX(-120%) skewX(-20deg)}100%{transform:translateX(320%) skewX(-20deg)}}
.hx-lang{text-decoration:none;display:block;position:absolute;right:clamp(16px,2vw,28px);top:50%;transform:translateY(-50%);z-index:7;width:clamp(210px,16vw,250px);padding:3px;border:0;border-radius:16px;background:conic-gradient(from var(--hx-a),#7a6440,#E8CF9A,#C7A66E,#fff3d6,#C7A66E,#7a6440);animation:hxTour 6s linear infinite;color:#111412;cursor:pointer;box-shadow:0 30px 60px -20px rgba(0,0,0,.9),0 0 34px -6px rgba(212,181,126,.55);transition:transform .35s cubic-bezier(.16,.84,.44,1),box-shadow .35s;}
.hx-lang-in{position:relative;display:flex;flex-direction:column;border-radius:13px;overflow:hidden;background:#FBF8F1;}
.hx-lang-img{position:relative;display:block;height:clamp(190px,24vh,250px);overflow:hidden;}
.hx-lang-img img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .7s cubic-bezier(.16,.84,.44,1);}
.hx-lang-img::after{content:"";position:absolute;top:0;bottom:0;left:0;width:35%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent);animation:hxReflet 5s ease-in-out infinite;}
.hx-lang-badge{position:absolute;top:12px;left:12px;padding:6px 10px;border-radius:100px;background:rgba(17,20,18,.78);color:#E8CF9A;font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;}
.hx-lang-txt{display:block;padding:16px 18px 6px;font-family:'Cormorant Garamond',serif;font-size:clamp(24px,1.9vw,30px);line-height:1.05;color:#111412;}
.hx-lang-sous{display:block;padding:0 18px 14px;font-size:13px;line-height:1.45;color:#5F6862;}
.hx-lang-fl{display:flex;align-items:center;justify-content:space-between;margin:0 12px 12px;padding:12px 14px;border-radius:100px;background:linear-gradient(180deg,#3E7A62,#2E5A49);color:#fff;font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;white-space:nowrap;gap:8px;box-shadow:inset 0 1px 0 rgba(255,255,255,.25);}
.hx-lang:hover{transform:translateY(-50%) translateX(-6px) scale(1.02);box-shadow:0 36px 70px -20px rgba(0,0,0,.95),0 0 48px -4px rgba(212,181,126,.8);}
.hx-lang:hover .hx-lang-img img{transform:scale(1.07);}
@media(prefers-reduced-motion:reduce){.hx-lang{animation:none}.hx-lang-img::after{display:none}}
@media(max-width:900px){
  .me-hero>[data-hero-col]{order:1;flex:none !important;padding-bottom:0 !important;}
  .me-hero>.hx-lang{order:2;}
  .me-hero>.me-hero-bar{order:3;margin-top:auto;padding-top:22px;}
  .hx-lang{position:relative;right:auto;top:auto;transform:none;margin:16px auto 0;width:calc(100% - 40px);max-width:420px;}
  .hx-lang:hover{transform:none;}
  .hx-lang-in{flex-direction:row;align-items:stretch;}
  .hx-lang-img{width:118px;height:auto;flex:none;}
  .hx-lang-corps{flex:1;display:flex;flex-direction:column;justify-content:center;}
  .hx-lang-txt{padding:12px 14px 4px;font-size:22px;}
  .hx-lang-sous{display:none;}
  .hx-lang-fl{margin:4px 12px 12px;padding:9px 12px;font-size:11px;}
  .hx-lang-badge{display:none;}
}
`;

export default function HeroExtension() {
  return (
    <>
      <style>{CSS}</style>
      <a href="/renovation-extension" className="hx-lang" aria-label="Agrandir votre maison : découvrir l’extension">
        <span className="hx-lang-in">
          <span className="hx-lang-img">
            <img src="/extension/extension-cube-blanc-jardin.webp" alt="" width={1280} height={720} loading="eager" decoding="async" />
            <span className="hx-lang-badge">Extension</span>
          </span>
          <span className="hx-lang-corps">
            <span className="hx-lang-txt">Agrandir votre maison&nbsp;?</span>
            <span className="hx-lang-sous">Une pièce en plus, sans déménager. Meximieux et alentours.</span>
            <span className="hx-lang-fl">Nos extensions <span aria-hidden="true">→</span></span>
          </span>
        </span>
      </a>
    </>
  );
}
