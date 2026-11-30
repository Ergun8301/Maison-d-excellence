'use client';

import { useEffect } from 'react';
import { useVals } from '@/components/Site';
import type { Opt } from '@/components/site-vals';

/**
 * Simulateur de l'accueil, version « un seul écran » (maquette V4 validée
 * par Ergun le 30/11) : les six critères et le prix tiennent ensemble.
 * - Ordinateur : critères à gauche, prix dans un panneau sombre à droite.
 * - Téléphone : prix dans une barre sombre collée en bas de l'écran
 *   (position: sticky) tant que la carte est visible.
 * Le bouton du prix mène au formulaire « estimation » (inchangé, Netlify Forms).
 * Mêmes données et mêmes calculs qu'avant (useVals).
 */

const SERIF = "'Cormorant Garamond',serif";
const VERT = '#2E5A49';
const ENCRE = '#111412';
const LABEL = { fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#77807A' } as const;

const actif = (o: Opt) => o.style.startsWith('background:#2E5A49');

function allerAuFormulaire() {
  const form = document.querySelector<HTMLFormElement>('form[name="estimation"]');
  if (!form) return;
  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  window.setTimeout(() => form.querySelector<HTMLInputElement>('input[name="nom"]')?.focus({ preventScroll: true }), 600);
}

function Pilules({ titre, options, petit = false, classe }: { titre: string; options: Opt[]; petit?: boolean; classe?: string }) {
  return (
    <div role="group" aria-label={titre} className={classe}>
      <div style={{ ...LABEL, marginBottom: '9px' }}>{titre}</div>
      <div style={{ display: 'flex', gap: '6px' }}>
        {options.map((o) => (
          <button key={o.label} type="button" onClick={o.onClick} aria-pressed={actif(o)} className="me-sim-pil" style={{ flex: 1, minWidth: 0, cursor: 'pointer', padding: petit ? '10px 4px' : '12px 4px', borderRadius: '8px', border: `1px solid ${actif(o) ? VERT : 'rgba(17,20,18,0.16)'}`, background: actif(o) ? VERT : '#fff', color: actif(o) ? '#fff' : '#4E534E', fontFamily: 'inherit', fontSize: petit ? '12.5px' : '13.5px', fontWeight: 600, lineHeight: 1.2 }}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function SimulateurPrix() {
  const v = useVals();

  // Téléphone : tant que la carte est à l'écran, la barre de prix occupe le bas ;
  // on masque les boutons WhatsApp et « haut de page » pour qu'ils ne la couvrent pas.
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
        <div style={{ gridColumn: '1 / -1' }}><Pilules titre="Niveau de livraison" options={v.finOptions ?? []} petit /></div>
        <div style={{ gridColumn: '1 / -1' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <label htmlFor="me-surface" style={LABEL}>Surface habitable</label>
            <span style={{ fontFamily: SERIF, fontSize: '30px', lineHeight: 1, color: ENCRE }}>
              {v.estSurface} <span style={{ fontSize: '0.55em', color: VERT }}>m²</span>
            </span>
          </div>
          <input id="me-surface" className="me-range" type="range" min={80} max={200} step={5} value={v.estSurface} onChange={v.setSurface} aria-label="Surface habitable en mètres carrés" style={{ marginTop: '10px' }} />
        </div>
        <Pilules titre="Plain-pied ou étage" options={v.nivOptions ?? []} classe="me-sim-niv" />
        <Pilules titre="Chambres" options={v.chOptions ?? []} classe="me-sim-ch" />
        <Pilules titre="Garage" options={v.garOptions ?? []} classe="me-sim-gar" />
        <Pilules titre="Vide sanitaire" options={v.vsOptions ?? []} classe="me-sim-vs" />
      </div>

      <div className="me-sim-prix">
        <div>
          <div style={{ ...LABEL, color: '#9CC4B2' }}>Votre estimation <span className="me-sim-ind">· indicative</span></div>
          <div className="me-sim-chiffre" aria-live="polite" style={{ fontFamily: SERIF, fontWeight: 300, lineHeight: 1.05, marginTop: '6px' }}>
            {v.estLow} – {v.estHigh} €
          </div>
          <div className="me-sim-m2" style={{ fontSize: '13px', color: '#B9C2BD', marginTop: '8px' }}>Soit environ {v.estM2} €/m² · hors terrain</div>
        </div>
        <button type="button" onClick={allerAuFormulaire} className="me-btn me-sim-btn" style={{ cursor: 'pointer', border: 'none', borderRadius: '100px', background: '#F7F7F4', color: ENCRE, fontFamily: 'inherit', fontWeight: 600, whiteSpace: 'nowrap' }}>
          <span className="me-sim-long">Recevoir le détail →</span>
          <span className="me-sim-court">Le détail →</span>
        </button>
      </div>
    </div>
  );
}
