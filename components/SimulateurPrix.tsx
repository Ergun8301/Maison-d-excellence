'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useVals } from '@/components/Site';
import type { Opt } from '@/components/site-vals';

/**
 * Simulateur de l'accueil, « un seul écran » (V5, 30/11, demandée par Ergun) :
 * les six critères, le prix ET le formulaire tiennent ensemble dans l'écran,
 * quand on arrive par le bouton « Estimation en ligne ».
 * - Ordinateur : critères à gauche, panneau sombre à droite (prix + formulaire).
 * - Téléphone : critères, puis le panneau sombre juste dessous.
 * Les explications longues passent dans des pastilles « i » (au toucher).
 * Le formulaire « estimation » (Netlify Forms) garde exactement ses champs.
 */

const SERIF = "'Cormorant Garamond',serif";
const LABEL = { fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#5F6862' } as const;

const actif = (o: Opt) => o.style.startsWith('background:#2E5A49');

function Info({ texte }: { texte: string }) {
  const [pos, setPos] = useState<{ top: number; left: number; width: number } | null>(null);
  const ref = useRef<HTMLSpanElement>(null);
  const bouton = useRef<HTMLButtonElement>(null);

  // La bulle est placée par rapport à l'ÉCRAN (position fixe), sous la pastille,
  // et ne peut jamais dépasser à gauche ou à droite : sur téléphone elle prend
  // toute la largeur utile, sur ordinateur elle reste près de la pastille.
  const ouvrir = () => {
    const r = bouton.current?.getBoundingClientRect();
    if (!r) return;
    const marge = 14;
    const width = window.innerWidth < 600 ? window.innerWidth - marge * 2 : 320;
    const left = Math.min(Math.max(marge, r.left + r.width / 2 - width / 2), window.innerWidth - width - marge);
    setPos({ top: r.bottom + 10, left, width });
  };

  useEffect(() => {
    if (!pos) return;
    const fermer = (e: Event) => { if (!ref.current?.contains(e.target as Node)) setPos(null); };
    const fermerTout = () => setPos(null);
    document.addEventListener('pointerdown', fermer);
    window.addEventListener('scroll', fermerTout, { passive: true });
    window.addEventListener('resize', fermerTout);
    return () => {
      document.removeEventListener('pointerdown', fermer);
      window.removeEventListener('scroll', fermerTout);
      window.removeEventListener('resize', fermerTout);
    };
  }, [pos]);

  return (
    <span ref={ref} className="me-sim-info-zone">
      <button ref={bouton} type="button" className="me-sim-info" aria-label="Plus d'informations" aria-expanded={!!pos} onClick={() => (pos ? setPos(null) : ouvrir())}>i</button>
      {/* Rendue dans <body> : un parent animé (transform / will-change) fausserait la position fixe. */}
      {pos && createPortal(<span role="tooltip" className="me-sim-bulle" style={{ top: pos.top, left: pos.left, width: pos.width }}>{texte}</span>, document.body)}
    </span>
  );
}

function Pilules({ titre, options, info, classe, petit = false }: { titre: string; options: Opt[]; info?: string; classe?: string; petit?: boolean }) {
  return (
    <div role="group" aria-label={titre} className={classe}>
      <div style={{ ...LABEL, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        {titre}
        {info && <Info texte={info} />}
      </div>
      <div className="me-sim-pils">
        {options.map((o) => (
          <button key={o.label} type="button" onClick={o.onClick} aria-pressed={actif(o)} className={`me-sim-pil${actif(o) ? ' is-on' : ''}${petit ? ' is-petit' : ''}`}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const CHAMP = 'me-sim-champ';

export default function SimulateurPrix() {
  const v = useVals();

  // Téléphone : tant que le simulateur est à l'écran, les boutons flottants
  // (WhatsApp, haut de page) s'effacent pour ne pas couvrir le formulaire.
  useEffect(() => {
    const carte = document.getElementById('estimation');
    if (!carte) return;
    const mq = window.matchMedia('(max-width: 900px)');
    const obs = new IntersectionObserver(([e]) => {
      document.documentElement.classList.toggle('me-prix-ouvert', e.isIntersecting && mq.matches);
    });
    obs.observe(carte);
    return () => {
      obs.disconnect();
      document.documentElement.classList.remove('me-prix-ouvert');
    };
  }, []);
  return (
    <div id="estimation" className="me-sim" data-reveal="">
      <div className="me-sim-crit">
        <Pilules titre="Niveau de livraison" options={v.finOptions ?? []} classe="me-sim-large" petit
          info="Clé en main : maison livrée prête à vivre. Prêt à finir : hors d'air, isolation, cloisons et réseaux posés, finitions à votre charge. Hors d'eau / hors d'air : gros œuvre, charpente, couverture et menuiseries extérieures." />
        <div className="me-sim-large">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <label htmlFor="me-surface" style={LABEL}>Surface habitable</label>
            <span style={{ fontFamily: SERIF, fontSize: '32px', lineHeight: 1, color: '#111412' }}>
              {v.estSurface} <span style={{ fontSize: '0.55em', color: '#2E5A49' }}>m²</span>
            </span>
          </div>
          <input id="me-surface" className="me-range" type="range" min={80} max={200} step={5} value={v.estSurface} onChange={v.setSurface} aria-label="Surface habitable en mètres carrés" style={{ marginTop: '12px' }} />
        </div>
        <Pilules titre="Plain-pied ou étage" options={v.nivOptions ?? []} classe="me-sim-niv" />
        <Pilules titre="Chambres" options={v.chOptions ?? []} classe="me-sim-ch" />
        <Pilules titre="Garage" options={v.garOptions ?? []} classe="me-sim-gar" />
        <Pilules titre="Vide sanitaire" options={v.vsOptions ?? []} classe="me-sim-vs"
          info="Le vide sanitaire isole la maison du sol et facilite le passage des réseaux. Nous le recommandons sur la plupart des terrains de la Plaine de l'Ain." />
      </div>

      <div className="me-sim-prix">
        <div className="me-sim-tete">
          <div style={{ ...LABEL, color: '#9CC4B2', display: 'flex', alignItems: 'center', gap: '8px' }}>
            Votre estimation
            <Info texte="Prix TTC (TVA 20 % comprise), comme tous les prix de construction annoncés aux particuliers. Fourchette indicative, hors terrain, frais de notaire, viabilisation, taxe d'aménagement et aménagements extérieurs. Seule une étude personnalisée engage l'entreprise." />
          </div>
          <div className="me-sim-chiffre" aria-live="polite" style={{ fontFamily: SERIF, fontWeight: 300, lineHeight: 1.05, marginTop: '6px' }}>
            {v.estLow} – <span style={{ color: '#CFE0D6' }}>{v.estHigh} €</span> <span className="me-sim-ttc">TTC</span>
          </div>
          <div style={{ fontSize: '12.5px', color: '#B9C2BD', marginTop: '6px' }}>Soit environ {v.estM2} €/m² TTC · hors terrain</div>
        </div>

        <ul className="me-sim-recap" aria-label="Votre configuration">
          <li><span>Livraison</span><b>{v.estFinition}</b></li>
          <li><span>Surface</span><b>{v.estSurface} m²</b></li>
          <li><span>Configuration</span><b>{v.estNiveau}</b></li>
          <li><span>Chambres</span><b>{v.estChambres}</b></li>
          <li><span>Garage</span><b>{v.estGarage}</b></li>
          <li><span>Vide sanitaire</span><b>{v.estVs}</b></li>
        </ul>

        {v.estSent ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{ width: '44px', height: '44px', flex: 'none', borderRadius: '50%', background: '#2E5A49', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '20px' }}>✓</div>
            <div>
              <div style={{ fontFamily: SERIF, fontSize: '24px', color: '#fff' }}>Demande enregistrée</div>
              <div style={{ fontSize: '13.5px', color: '#B9C2BD', marginTop: '4px' }}>Chiffrage détaillé sous 48 h ouvrées, poste par poste.</div>
            </div>
          </div>
        ) : null}
        {v.estNotSent ? (
          <form onSubmit={v.onEstSubmit} name="estimation" method="POST" data-netlify="true" data-netlify-honeypot="piege" className="me-sim-form">
            <input type="hidden" name="form-name" value="estimation" />
            <input type="hidden" name="configuration" value={v.estResume} />
            <p style={{ display: 'none' }}><label>Ne pas remplir : <input name="piege" /></label></p>
            <div className="me-sim-titre-form" style={{ fontFamily: SERIF, fontSize: '21px', color: '#fff', lineHeight: 1.15 }}>Recevoir le chiffrage détaillé</div>
            <input required name="nom" type="text" placeholder="Nom et prénom" aria-label="Nom et prénom" autoComplete="name" className={CHAMP} />
            <div className="me-sim-g2">
              <input required name="telephone" type="tel" placeholder="Téléphone" aria-label="Téléphone" autoComplete="tel" className={CHAMP} />
              <input required name="email" type="email" placeholder="Email" aria-label="Email" autoComplete="email" className={CHAMP} />
            </div>
            <label style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '12px', color: '#B9C2BD', lineHeight: 1.45, cursor: 'pointer' }}>
              <input required type="checkbox" style={{ marginTop: '1px', width: '16px', height: '16px', accentColor: "#C7A66E", flex: 'none' }} />
              <span>J&apos;accepte que mes données servent à me transmettre cette estimation. Aucune revente.</span>
            </label>
            <button type="submit" className="me-btn me-sim-envoi">Recevoir l&apos;estimation détaillée →</button>
          </form>
        ) : null}
      </div>
    </div>
  );
}
