'use client';

import { useEffect, useState } from 'react';

/**
 * Bandeau de prix sur téléphone, pendant que le visiteur règle le simulateur.
 *
 * Problème : sur téléphone, les critères occupent tout l'écran et la
 * fourchette n'apparaît qu'en descendant ; rien ne marque le moment où l'on
 * « valide » son estimation. Ce bandeau, collé en bas de l'écran, montre la
 * fourchette en direct et mène au formulaire existant (inchangé).
 *
 * Il apparaît sur téléphone et sur ordinateur, seulement quand on règle les
 * critères alors que la carte du prix est hors de l'écran (voir `visible`).
 *
 * Trois mises en page à comparer (VARIANTE).
 */

export type Variante = 'v1' | 'v2' | 'v3';
export const VARIANTE: Variante = 'v3';

const SERIF = "'Cormorant Garamond',serif";

function allerAuFormulaire() {
  const form = document.querySelector<HTMLFormElement>('form[name="estimation"]');
  if (!form) return;
  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  window.setTimeout(() => form.querySelector<HTMLInputElement>('input[name="nom"]')?.focus({ preventScroll: true }), 600);
}

export default function BandeauPrix({ low, high, variante = VARIANTE }: { low: string; high: string; variante?: Variante }) {
  const [criteres, setCriteres] = useState(false);
  const [prix, setPrix] = useState(false);
  const [formulaire, setFormulaire] = useState(false);
  const [ordinateur, setOrdinateur] = useState(false);

  useEffect(() => {
    const crit = document.getElementById('estimation');
    const form = document.querySelector('form[name="estimation"]');
    // Les chiffres de la fourchette, dans la carte sombre « Votre estimation »
    // (le bloc qui suit l'en-tête de la carte, seul h3 de ce nom).
    const carte = [...document.querySelectorAll('h3')].find((h) => h.textContent?.trim() === 'Votre estimation')?.parentElement?.nextElementSibling;
    if (!crit || !form || !carte) return;
    const obs = [
      new IntersectionObserver(([e]) => setCriteres(e.isIntersecting), { threshold: 0.15 }),
      new IntersectionObserver(([e]) => setPrix(e.intersectionRatio > 0.9), { threshold: [0, 0.9, 1] }),
      new IntersectionObserver(([e]) => setFormulaire(e.isIntersecting), { threshold: 0.2 }),
    ];
    obs[0].observe(crit);
    obs[1].observe(carte);
    obs[2].observe(form);
    const mq = window.matchMedia('(min-width: 901px)');
    const maj = () => setOrdinateur(mq.matches);
    maj();
    mq.addEventListener('change', maj);
    return () => {
      obs.forEach((o) => o.disconnect());
      mq.removeEventListener('change', maj);
    };
  }, []);

  // Le bandeau s'affiche quand on règle les critères sans voir la carte du prix.
  // Sur téléphone, il s'efface aussi dès que le formulaire est à l'écran. Sur
  // ordinateur, le formulaire est à côté des derniers critères : le bandeau y
  // reste, son bouton y mène directement.
  const visible = criteres && !prix && (ordinateur || !formulaire);

  // Les boutons flottants (WhatsApp, retour en haut) remontent au-dessus du
  // bandeau, comme ils le font déjà au-dessus du bandeau de consentement.
  useEffect(() => {
    document.documentElement.classList.toggle('me-prix-ouvert', visible);
    return () => document.documentElement.classList.remove('me-prix-ouvert');
  }, [visible]);
  const cls = `me-bandeau-prix me-bandeau-prix-${variante}${visible ? ' me-bandeau-prix-on' : ''}`;

  if (variante === 'v2') {
    return (
      <div className={cls} aria-hidden={!visible}>
        <button type="button" onClick={allerAuFormulaire} tabIndex={visible ? 0 : -1} style={{ display: 'flex', alignItems: 'center', gap: '14px', width: '100%', border: 'none', cursor: 'pointer', padding: '10px 10px 10px 22px', borderRadius: '100px', background: '#FFFFFF', boxShadow: '0 18px 40px -12px rgba(17,20,18,0.45)', fontFamily: 'inherit', textAlign: 'left' }}>
          <span style={{ flex: 1 }}>
            <span style={{ display: 'block', fontSize: '10.5px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#2E5A49', fontWeight: 700 }}>Votre estimation</span>
            <span style={{ display: 'block', fontFamily: SERIF, fontSize: '23px', color: '#111412', whiteSpace: 'nowrap' }}>{low} – {high} €</span>
          </span>
          <span aria-hidden="true" style={{ width: '46px', height: '46px', flex: 'none', borderRadius: '50%', background: '#2E5A49', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>→</span>
        </button>
      </div>
    );
  }

  if (variante === 'v3') {
    return (
      <div className={cls} aria-hidden={!visible}>
        <div style={{ background: '#FFFFFF', borderTop: '1px solid rgba(17,20,18,0.1)', boxShadow: '0 -18px 40px -24px rgba(17,20,18,0.5)', padding: '14px 18px calc(14px + env(safe-area-inset-bottom))' }}>
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#77807A', fontWeight: 600 }}>
            <span style={{ flex: 1, height: '3px', borderRadius: '3px', background: '#2E5A49' }} />
            <span style={{ flex: 1, height: '3px', borderRadius: '3px', background: 'rgba(17,20,18,0.12)' }} />
            <span style={{ whiteSpace: 'nowrap' }}>Étape 1 sur 2</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '10px' }}>
            <span style={{ flex: 1, fontFamily: SERIF, fontSize: '22px', color: '#111412', lineHeight: 1.15 }}>
              {low} – {high} €
            </span>
            <button type="button" onClick={allerAuFormulaire} tabIndex={visible ? 0 : -1} style={{ border: 'none', cursor: 'pointer', padding: '13px 18px', borderRadius: '100px', background: '#2E5A49', color: '#fff', fontFamily: 'inherit', fontSize: '14px', fontWeight: 600, whiteSpace: 'nowrap' }}>
              Valider →
            </button>
          </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cls} aria-hidden={!visible}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#111412', color: '#F7F7F4', padding: '14px 18px calc(14px + env(safe-area-inset-bottom))', boxShadow: '0 -18px 40px -20px rgba(0,0,0,0.6)' }}>
        <span style={{ flex: 1 }}>
          <span style={{ display: 'block', fontSize: '10.5px', letterSpacing: '0.16em', textTransform: 'uppercase', color: '#9CC4B2', fontWeight: 600 }}>Votre estimation</span>
          <span style={{ display: 'block', fontFamily: SERIF, fontSize: '22px', whiteSpace: 'nowrap' }}>{low} – {high} €</span>
        </span>
        <button type="button" onClick={allerAuFormulaire} tabIndex={visible ? 0 : -1} style={{ border: 'none', cursor: 'pointer', padding: '13px 18px', borderRadius: '100px', background: '#2E5A49', color: '#fff', fontFamily: 'inherit', fontSize: '14px', fontWeight: 600, whiteSpace: 'nowrap' }}>
          Recevoir le détail →
        </button>
      </div>
    </div>
  );
}
