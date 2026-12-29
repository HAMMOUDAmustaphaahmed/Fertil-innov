// Référence de terrain (projet des Avinières) : frise des phases (2018 → 2026) et indicateurs suivis.
import { useRef } from 'react';
import Icon from './Icons';
import { useLang } from '../i18n/LangProvider';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap';

const REF_DEBUT = 2018; const REF_FIN = 2026;
export default function ReferenceTerrain() {
  const { t } = useLang();
  const ref = useRef(null);
  useGSAP(() => {
    const q = gsap.utils.selector(ref);
    if (prefersReducedMotion()) return;
    q('[data-bar]').forEach((b) => gsap.fromTo(b, { width: '0%' }, { width: b.dataset.bar, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 94%', once: true } }));
  }, { scope: ref });
  // Position et largeur de chaque phase sur la frise (années entières, bornes incluses)
  const span = REF_FIN - REF_DEBUT + 1;
  const phases = [
    { l: t('perf_ref_0'), a: 2018, b: 2018 }, { l: t('perf_ref_1'), a: 2019, b: 2021 },
    { l: t('perf_ref_2'), a: 2022, b: 2022 }, { l: t('perf_ref_3'), a: 2022, b: 2026 },
  ].map((o) => ({ ...o, d: o.a === o.b ? `${o.a}` : `${o.a} – ${o.b}`, from: ((o.a - REF_DEBUT) / span) * 100, w: ((o.b - o.a + 1) / span) * 100 }));

  return (
    <div ref={ref} className="reveal relative overflow-hidden rounded-[2rem] bg-fi-deep text-white">
          <div aria-hidden className="pointer-events-none absolute inset-0"><div className="grain h-full" /></div>
          <div className="relative grid lg:grid-cols-2">
            {/* Le projet : phases et méthode */}
            <div className="p-6 md:p-10">
              <p className="kicker !text-fi-accent flex items-center gap-2"><Icon name="target" size="h-5 w-5" /> {t('perf_objectifs')}</p>
              <p className="mt-5 font-display text-2xl font-semibold leading-tight">{t('perf_ref_titre')}</p>
              <p className="mt-1 text-sm text-white/65">{t('perf_ref_lieu')}</p>
              <div className="mt-6 space-y-4">
                {phases.map((o) => (
                  <div key={o.l}>
                    <div className="flex justify-between gap-3 text-sm"><span className="text-white/85">{o.l}</span><span className="shrink-0 tabular-nums text-white/60">{o.d}</span></div>
                    <div className="mt-1.5 h-2 rounded-full bg-white/10 overflow-hidden"><div data-bar={`${o.w}%`} className="h-full rounded-full bg-gradient-to-r from-fi-secondary to-fi-accent" style={{ marginLeft: `${o.from}%`, width: `${o.w}%` }} /></div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-white/75">{t('perf_ref_methode')}</p>
            </div>
            {/* Indicateurs suivis sur le site */}
            <div className="border-t border-white/10 p-6 md:p-10 lg:border-l lg:border-t-0">
              <p className="kicker !text-fi-accent flex items-center gap-2"><Icon name="globe" size="h-5 w-5" /> {t('perf_carbone')}</p>
              <ul className="mt-5 space-y-4">
                {[1, 2, 3, 4].map((n) => (
                  <li key={n} className="flex gap-3">
                    <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-fi-accent" />
                    <div><p className="font-display text-lg font-semibold leading-tight">{t(`perf_ind_${n}`)}</p><p className="mt-0.5 text-sm text-white/65">{t(`perf_ind_${n}_note`)}</p></div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
    </div>
  );
}
