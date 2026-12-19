import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SEO from '../components/SEO';
import Icon, { SERVICE_ICON } from '../components/Icons';
import Hero from '../components/HeroMicroscope';
import MicroCanvas from '../components/MicroCanvas';
import { SectionHeader, Counter, PartnersMarquee } from '../components/ui';
import { useLang } from '../i18n/LangProvider';
import { useSite, useImage, imgSrc, useFacts, FACTS } from '../site/SiteProvider';
import { useReveal } from '../hooks/useReveal';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../lib/gsap';
import { openPois, teasePois } from '../lib/pois';
import { rafThrottle } from '../lib/raf';

const vis = (list) => (list || []).filter((x) => x.visible !== false);
const fmtDate = (iso, lang) => new Intl.DateTimeFormat({ fr: 'fr-FR', en: 'en-GB', es: 'es-ES' }[lang], { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${iso}T12:00:00Z`));
const pad = (n) => String(n).padStart(2, '0');

// ---------------------------------------------------------------------------
// Boîte de Petri décorative : colonies pseudo-aléatoires (stables par graine), qui poussent à l'entrée.
// ---------------------------------------------------------------------------
function Petri({ seed = 1, icon, dark = false, className = '' }) {
  let s = seed * 9301 + 49297;
  const rand = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  const palette = dark ? ['#8bc34a', '#c8e6c9', '#e9dcb5'] : ['#8bc34a', '#4caf50', '#d8b98a', '#a5d6a7'];
  const cols = Array.from({ length: 16 }, () => {
    const a = rand() * Math.PI * 2; const r = 18 + rand() * 66;
    return { x: 100 + Math.cos(a) * r, y: 100 + Math.sin(a) * r, r: 2 + rand() * 7, c: palette[(rand() * palette.length) | 0] };
  });
  return (
    <div className={`petri relative aspect-square ${className}`}>
      <svg viewBox="0 0 200 200" className="petri-spin absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="100" cy="100" r="98" fill="none" stroke={dark ? 'rgb(255 255 255 / 0.18)' : 'rgb(var(--fi-dark) / 0.12)'} strokeWidth="1" strokeDasharray="1 5" />
        <circle cx="100" cy="100" r="92" fill={dark ? 'rgb(255 255 255 / 0.04)' : 'rgb(255 255 255 / 0.7)'} stroke={dark ? 'rgb(255 255 255 / 0.25)' : 'rgb(var(--fi-dark) / 0.15)'} strokeWidth="5" />
        <circle cx="100" cy="100" r="86" fill={dark ? 'rgb(139 195 74 / 0.06)' : 'rgb(var(--fi-mint) / 0.9)'} />
        {cols.map((c, i) => (
          <g key={i} className="petri-col" style={{ transformOrigin: `${c.x}px ${c.y}px` }}>
            <circle cx={c.x} cy={c.y} r={c.r * 1.9} fill={c.c} opacity="0.15" />
            <circle cx={c.x} cy={c.y} r={c.r} fill={c.c} opacity="0.85" />
          </g>
        ))}
        <ellipse cx="66" cy="44" rx="34" ry="9" fill="white" opacity={dark ? 0.08 : 0.6} transform="rotate(-30 66 44)" />
      </svg>
      {icon && <div className="absolute inset-[30%] flex items-center justify-center rounded-full bg-white/90 shadow-leaf">{icon}</div>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Services : cartes « boîtes de Petri » empilées. Chaque carte colle sous l'en-tête ; la suivante
// la recouvre pendant qu'elle recule en 3D. Même effet sur mobile (sticky + scrub).
// ---------------------------------------------------------------------------
const CARD_TONES = ['bg-white', 'bg-fi-mint', 'bg-[#f3ead9]', 'bg-[#e4f1d6]'];

function Services() {
  const { t, p, L } = useLang();
  const { listes } = useSite();
  const services = vis(listes.services);
  const ref = useRef(null);
  useReveal([services.length], ref);
  useGSAP((context, contextSafe) => {
    if (prefersReducedMotion()) return;
    const cards = gsap.utils.toArray(ref.current.querySelectorAll('.stack-card'));
    cards.forEach((card, i) => {
      // Colonies qui poussent quand la carte arrive. Tween créé seulement quand la carte approche (encore hors
      // écran, d'où aucun saut visible) : GSAP mesure chaque colonie SVG (getBBox), et les ~190 mesures faites
      // d'un coup au montage de l'accueil figeaient la transition de page.
      ScrollTrigger.create({
        trigger: card, start: 'top bottom+=400', once: true,
        // contextSafe : créé plus tard, le tween reste rattaché au contexte (nettoyé en quittant l'accueil)
        onEnter: contextSafe(() => gsap.from(card.querySelectorAll('.petri-col'), { scale: 0, duration: 0.8, ease: 'back.out(2.5)', stagger: 0.04, scrollTrigger: { trigger: card, start: 'top 75%', once: true } })),
      });
      const next = cards[i + 1];
      if (!next) return;
      // Assombrissement : voile noir à 6 % (identique à brightness(0.94)) animé en opacité, sans repeindre la carte
      const st = { trigger: next, start: 'top bottom', end: 'top 30%', scrub: true };
      gsap.to(card.querySelector('.stack-inner'), { scale: 0.9, rotationX: -8, transformPerspective: 1200, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: st });
      gsap.fromTo(card.querySelector('.stack-shade'), { opacity: 0 }, { opacity: 0.06, ease: 'none', scrollTrigger: { ...st } });
    });
  }, { scope: ref, dependencies: [services.length] });

  const all = [...services.map((s, i) => ({ ...s, kind: 'service', i })), { id: 'formations', kind: 'formations', i: services.length }];
  return (
    <section ref={ref} id="services" className="section relative">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader kicker={t('services_kicker')} title={t('services_titre')} text={t('services_texte')} />
          <Link to={p('/services')} className="reveal btn-ghost">{t('services_lien')} <ArrowRight size={16} aria-hidden /></Link>
        </div>
        <ol className="mt-12 space-y-6">
          {all.map((s) => {
            const dark = s.kind === 'formations';
            const top = `calc(var(--header-h) + 1rem + ${s.i * 14}px)`;
            const href = dark ? p('/formations') : `${p('/services')}#${s.id}`;
            return (
              <li key={s.id} className="stack-card sticky" style={{ top }}>
                <Link to={href} className={`stack-inner group relative grid overflow-hidden rounded-[2rem] border md:grid-cols-[1.15fr_0.85fr] md:min-h-[26rem] shadow-[0_30px_60px_-40px_rgb(var(--fi-deep)/0.45)] ${dark ? 'bg-fi-deep text-white border-white/10 grain' : `${CARD_TONES[s.i % CARD_TONES.length]} border-fi-light/70`}`}>
                  <div className="relative flex flex-col p-7 md:p-10">
                    <p className={`font-display text-sm font-semibold tabular-nums ${dark ? 'text-fi-accent' : 'text-fi-primary'}`}>{pad(s.i + 1)} <span className="opacity-40">/ {pad(all.length)}</span></p>
                    <h3 className={`mt-6 text-display-md ${dark ? '!text-white' : ''}`}>{dark ? t('nav_formations') : L(s.titre)}</h3>
                    <p className={`mt-4 max-w-md text-[1.02rem] leading-relaxed ${dark ? 'text-white/75' : 'text-fi-text/75'}`}>{dark ? t('formations_texte') : L(s.resume)}</p>
                    <span className={`mt-auto pt-8 inline-flex items-center gap-3 text-sm font-semibold ${dark ? 'text-fi-accent' : 'text-fi-dark'}`}>
                      <span className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-45 ${dark ? 'bg-fi-accent text-fi-deep' : 'bg-fi-dark text-white'}`}><ArrowUpRight size={18} aria-hidden /></span>
                      {t('decouvrir')}
                    </span>
                  </div>
                  <div className="relative hidden md:flex items-center justify-center p-8">
                    <Petri seed={s.i + 3} dark={dark} className="w-[min(100%,20rem)]"
                      icon={dark
                        ? <Icon name="cap" className="h-full w-full items-center justify-center text-fi-dark" size="h-3/5 w-3/5" />
                        : <Icon name={SERVICE_ICON[s.id]} emoji={s.emoji} className="h-full w-full items-center justify-center text-fi-dark" size="h-3/5 w-3/5" />} />
                  </div>
                  {/* Mobile : petite boîte de Petri en coin */}
                  <Petri seed={s.i + 3} dark={dark} className="md:hidden absolute -right-6 -top-6 w-28 opacity-80" />
                  <span aria-hidden className="stack-shade pointer-events-none absolute inset-0 bg-black opacity-0" />
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Processus : quatre étapes numérotées (01 → 04), titre sur une ligne, textes justifiés. Aucune animation liée au
// défilement : les cartes ne changent plus de couleur quand on les dépasse.
// ---------------------------------------------------------------------------
function Process() {
  const { t, L, p } = useLang();
  const { processus } = useSite();
  const ref = useRef(null);
  useReveal([], ref);
  return (
    <section ref={ref} className="section bg-fi-mint/50 horizons">
      <div className="wrap">
        <p className="reveal kicker">{t('processus_kicker')}</p>
        <h2 className="reveal mt-2 text-display-md lg:whitespace-nowrap">{t('processus_titre')}</h2>
        <p className="reveal mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-fi-text/75">{t('processus_texte')}</p>
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {processus.map((s, i) => (
            <li key={s.id} className="reveal flex flex-col rounded-[1.75rem] border border-fi-light/80 bg-white p-6 md:p-7">
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-6xl font-bold leading-none text-fi-primary tabular-nums">{pad(i + 1)}</span>
                <Icon emoji={s.emoji} tile="light" className="h-14 w-14" size="h-8 w-8" />
              </div>
              <h3 className="mt-6 text-display-sm">{L(s.titre)}</h3>
              <p className="mt-3 text-justify leading-relaxed text-fi-text/75">{L(s.texte)}</p>
            </li>
          ))}
        </ol>
        <div className="reveal mt-10 flex flex-wrap gap-3">
          <Link to={p('/services')} className="btn-primary">{t('pourquoi_bouton_1')}</Link>
          <Link to={p('/contact')} state={{ subject: 'devis' }} className="btn-ghost">{t('pourquoi_bouton_2')}</Link>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Réalisations : accordéon de « carottes de sol ». Les panneaux fermés sont étroits, en bichromie verte, titre
// vertical ; le panneau ouvert s'élargit et sa photo reprend vie en couleur par un cercle qui part du pointeur
// (du centre au toucher / en lecture auto), puis zoom lent façon cinéma, parallaxe au pointeur et viseur de
// terrain (coins, réticule, étiquette d'échantillon avec coordonnées GPS). Ouverture au survol, au toucher ou
// au clavier ; défilement automatique toutes les 6 s tant que la section est visible et sans interaction.
// ---------------------------------------------------------------------------
const CORE_DELAY = 6000;
// Spores qui s'élèvent sur la photo ouverte : [position %, retard s, taille]
const SPORES = [[12, 0, 4], [26, 1.4, 3], [41, 0.6, 5], [58, 2.1, 3], [69, 0.9, 4], [83, 1.7, 3], [92, 0.3, 5]];
// Pointeur → variables CSS : origine du cercle de couleur, réticule, parallaxe
const aimAt = (el, cx, cy) => {
  const r = el.getBoundingClientRect();
  const x = (cx - r.left) / r.width; const y = (cy - r.top) / r.height;
  el.style.setProperty('--px', `${x * 100}%`); el.style.setProperty('--py', `${y * 100}%`);
  el.style.setProperty('--dx', (x - 0.5).toFixed(3)); el.style.setProperty('--dy', (y - 0.5).toFixed(3));
};
function Realisations() {
  const { t, L, p } = useLang();
  const navigate = useNavigate();
  const { listes } = useSite();
  const facts = useFacts();
  const list = vis(listes.realisations);
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  // Suivi du pointeur limité à une mesure par image (currentTarget est relu ici : React le vide après l'événement)
  const [aimMove] = useState(() => rafThrottle(({ el, x, y }) => aimAt(el, x, y)));
  useEffect(() => aimMove.cancel, [aimMove]);
  useReveal([list.length], ref);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const auto = inView && !paused && list.length > 1;
  useEffect(() => {
    if (!auto) return undefined;
    const id = setTimeout(() => setActive((a) => (a + 1) % list.length), CORE_DELAY);
    return () => clearTimeout(id);
  }, [auto, active, list.length]);
  const open = (i) => { setActive(i); setPaused(true); };
  // Panneau déjà ouvert : le clic mène à la famille correspondante de la page « Nos réalisations »
  const click = (i) => { if (i === active) navigate(`${p('/realisations')}#${list[i].id}`); else open(i); };
  const hover = (i) => { if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) open(i); };

  const counters = [
    // Compteurs tirés du contenu du site : identiques sur toutes les pages, vérifiables par le visiteur.
    ...FACTS.map(([f, k]) => ({ v: facts[f], suffix: '', k })),
  ];

  return (
    <section ref={ref} id="realisations" className="relative overflow-hidden bg-fi-deep py-20 md:py-28 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-50"><div className="grain h-full" /></div>
      <div className="wrap relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader dark kicker={t('realisations_kicker')} title={t('realisations_titre')} text={t('realisations_texte')} />
          <Link to={p('/realisations')} className="reveal btn-accent">{t('realisations_lien')} <ArrowRight size={16} aria-hidden /></Link>
        </div>
        <div className="reveal mt-10 flex flex-col gap-3 md:mt-14 md:h-[34rem] md:flex-row">
          {list.map((r, i) => {
            const on = i === active;
            return (
              <button key={r.id} type="button" aria-expanded={on} onClick={() => click(i)} onMouseEnter={(e) => { aimAt(e.currentTarget, e.clientX, e.clientY); hover(i); }} onPointerMove={(e) => aimMove({ el: e.currentTarget, x: e.clientX, y: e.clientY })} onFocus={() => open(i)}
                className={`core relative overflow-hidden rounded-[1.75rem] text-left ring-1 ring-white/10 outline-none transition-all duration-700 ease-[cubic-bezier(.7,0,.2,1)] focus-visible:ring-2 focus-visible:ring-fi-accent ${on ? 'h-[27rem] md:h-auto md:flex-[5]' : 'h-[4.5rem] md:h-auto md:flex-[1]'}`}>
                {/* Fond : la photo en bichromie verte (panneau fermé) */}
                <span aria-hidden className="core-duo absolute inset-0">
                  <img src={imgSrc(r.image)} alt="" width={800} height={600} loading="lazy" decoding="async" data-fx-off className="h-full w-full object-cover" />
                </span>
                {/* Dessus : la photo en couleur, révélée en cercle depuis le pointeur, zoom lent et parallaxe */}
                <span className="core-color absolute inset-0 overflow-hidden" style={{ clipPath: `circle(${on ? '150%' : '0%'} at var(--px, 50%) var(--py, 60%))` }}>
                  <span className="core-par absolute -inset-6 block">
                    <img src={imgSrc(r.image)} alt={L(r.titre)} width={800} height={600} loading="lazy" decoding="async" data-fx-off className={`h-full w-full object-cover ${on ? 'core-kb' : ''}`} />
                  </span>
                </span>
                <span aria-hidden className={`absolute inset-0 transition-opacity duration-700 ${on ? 'bg-gradient-to-t from-black/85 via-black/20 to-transparent' : 'bg-fi-deep/30'}`} />
                {/* Ouverture : un reflet de soleil balaie la photo, des spores s'élèvent */}
                {on && <span aria-hidden key={`sweep${active}`} className="core-sweep pointer-events-none absolute inset-0" />}
                {on && <span aria-hidden className="pointer-events-none absolute inset-0">{SPORES.map(([x, d, sz], k) => <span key={k} className="core-spore" style={{ left: `${x}%`, width: sz, height: sz, animationDelay: `${d}s` }} />)}</span>}
                {/* Carotte de sol : bande de terre (humus, horizons, grains) avec herbe en surface ; les racines y poussent à l'ouverture */}
                <span aria-hidden className="core-soil pointer-events-none absolute inset-x-0 bottom-0 h-[14%]">
                  <span className="f-grass absolute inset-x-0 bottom-full h-4 opacity-90" />
                  <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 40" preserveAspectRatio="none" fill="none">
                    {['M50 0 C 49 12, 53 22, 50 40', 'M50 8 C 40 14, 32 18, 22 30', 'M50 14 C 60 20, 70 24, 80 36', 'M30 0 C 30 10, 26 18, 24 26', 'M72 0 C 72 8, 76 16, 78 24'].map((d, k) => (
                      <path key={k} d={d} pathLength="1" className={`core-root ${on ? 'is-on' : ''}`} style={{ transitionDelay: on ? `${0.6 + k * 0.12}s` : '0s' }} stroke="#f3e6c8" strokeWidth={k ? 1.2 : 2} vectorEffect="non-scaling-stroke" strokeLinecap="round" />
                    ))}
                  </svg>
                </span>
                {/* Viseur de terrain sur le panneau ouvert : coins, réticule (souris), étiquette d'échantillon */}
                <span aria-hidden className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${on ? 'opacity-100 delay-500' : 'opacity-0'}`}>
                  <span className="core-corner left-4 top-4 border-l-2 border-t-2" /><span className="core-corner right-4 top-4 border-r-2 border-t-2" />
                  <span className="core-corner bottom-[calc(14%+1rem)] left-4 border-b-2 border-l-2" /><span className="core-corner bottom-[calc(14%+1rem)] right-4 border-b-2 border-r-2" />
                  <span className="core-cross" />
                  <span className="absolute right-5 top-5 flex items-center gap-3 rounded-xl border border-white/20 bg-black/30 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-md">
                    <span className="flex flex-col leading-tight"><span className="text-fi-accent">{t('real_echantillon')} FI-{pad(i + 1)}</span></span>
                    <span className="core-barcode h-6 w-10" />
                  </span>
                </span>
                {/* Panneau fermé : numéro et titre (vertical sur grand écran) */}
                <span aria-hidden className={`absolute inset-0 transition-opacity ${on ? 'opacity-0 duration-100' : 'opacity-100 delay-300 duration-500'}`}>
                  <span className="absolute inset-y-0 left-0 flex items-center gap-3 px-5 md:hidden">
                    <span className="h-1.5 w-1.5 rounded-full bg-fi-accent" />
                    <span className="font-semibold text-white/90">{L(r.titre)}</span>
                  </span>
                  <span className="absolute inset-x-0 top-0 bottom-[14%] hidden flex-col items-center justify-end py-7 md:flex">
                    <span className="whitespace-nowrap text-sm font-semibold tracking-wide text-white/90 [writing-mode:vertical-rl] rotate-180">{L(r.titre)}</span>
                  </span>
                </span>
                {/* Panneau ouvert : détails */}
                <span className={`absolute inset-x-0 bottom-[14%] block p-6 md:p-8 transition-all duration-700 ${on ? 'translate-y-0 opacity-100 delay-300' : 'pointer-events-none translate-y-6 opacity-0'}`}>
                  <span className="flex items-center gap-3 text-xs font-semibold">
                    <span className="rounded-full border border-fi-accent/40 bg-fi-accent/15 px-3 py-1 text-fi-accent backdrop-blur">{L(r.categorie)}</span>
                  </span>
                  <span className="mt-3 block font-display text-display-sm md:text-display-md text-white">{L(r.titre)}</span>
                  <span className="mt-3 block space-y-1.5 text-sm text-white/85">{(r.points || []).map((pt, k) => <span key={k} className="flex gap-2"><span aria-hidden className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-fi-accent" />{L(pt)}</span>)}</span>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-fi-accent">{t('realisations_lien')} <ArrowUpRight size={16} aria-hidden /></span>
                  {on && auto && <span aria-hidden className="mt-5 block h-0.5 w-full overflow-hidden rounded-full bg-white/15"><span key={active} className="core-progress block h-full bg-fi-accent" style={{ animationDuration: `${CORE_DELAY}ms` }} /></span>}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="wrap relative mt-14">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] bg-white/10 md:grid-cols-4">
          {counters.map((c) => (
            <div key={c.k} className="reveal bg-fi-deep p-6 md:p-8">
              <dd className="font-display text-5xl md:text-6xl font-semibold bg-gradient-to-br from-white to-fi-accent bg-clip-text text-transparent"><Counter value={c.v} suffix={c.suffix} /></dd>
              <dt className="mt-2 text-sm text-white/65">{t(c.k)}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Référence de terrain : la phytostabilisation des haldes des Avinières. Frise des phases (2018 → 2026),
// indicateurs suivis, photo du site. Lien vers la réalisation détaillée.
// ---------------------------------------------------------------------------
const REF_DEBUT = 2018; const REF_FIN = 2026;
function Performance() {
  const { t, p } = useLang();
  const ref = useRef(null);
  useReveal([], ref);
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
    <section ref={ref} className="section">
      <div className="wrap">
        <p className="reveal kicker">{t('perf_kicker')}</p>
        <h2 className="reveal mt-2 max-w-4xl text-display-md">{t('perf_titre')}</h2>
        <div className="reveal relative mt-12 overflow-hidden rounded-[2rem] bg-fi-deep text-white">
          <div aria-hidden className="pointer-events-none absolute inset-0"><div className="grain h-full" /></div>
          <div className="relative grid lg:grid-cols-3">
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
            {/* Photo du site + lien vers la réalisation */}
            <Link to={`${p('/realisations')}#avinieres`} className="group relative block min-h-[18rem] overflow-hidden lg:min-h-0">
              <img src={imgSrc('real-avinieres-apres')} alt={t('perf_ref_titre')} width={800} height={600} loading="lazy" decoding="async" data-fx-off className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <span className="absolute inset-x-5 bottom-5 inline-flex items-center gap-2 text-sm font-semibold text-white">{t('perf_ref_lien')} <ArrowUpRight size={16} aria-hidden /></span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Partenaires, puis « Ils nous font confiance » : deux bandeaux distincts, logos en couleur.
// ---------------------------------------------------------------------------
function Partenaires() {
  const { t } = useLang();
  const ref = useRef(null);
  useReveal([], ref);
  return (
    <section ref={ref} className="section !pb-16 overflow-hidden">
      <div className="wrap"><SectionHeader align="center" kicker={t('partenaires_kicker')} title={t('partenaires_titre')} /></div>
      <div className="mt-10"><PartnersMarquee groupe="partenaire" /></div>
      <div className="wrap mt-20"><SectionHeader align="center" kicker={t('clients_kicker')} title={t('clients_titre')} /></div>
      <div className="mt-10"><PartnersMarquee groupe="client" reverse /></div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Petit Pois : au milieu des micro-organismes, suit le pointeur ; démonstration de conversation.
// ---------------------------------------------------------------------------
function PoisSection() {
  const { t } = useLang();
  const img = useImage();
  const ref = useRef(null);
  const micro = useRef(null);
  useReveal([], ref);
  // useEffect (après celui du canvas enfant) : l'API du canvas existe alors.
  useEffect(() => { micro.current?.set(0.75); }, []);
  useGSAP(() => {
    ScrollTrigger.create({ trigger: ref.current, start: 'top 60%', once: true, onEnter: () => teasePois(t('pois_bulle')) });
    if (prefersReducedMotion()) return undefined;
    const q = gsap.utils.selector(ref);
    gsap.from(q('.mascot'), { y: 60, rotate: -6, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true } });
    gsap.timeline({ scrollTrigger: { trigger: q('.chat')[0], start: 'top 80%', once: true } })
      .from(q('.msg-q'), { y: 20, opacity: 0, scale: 0.9, transformOrigin: '100% 100%', duration: 0.5, ease: 'back.out(2)' })
      .from(q('.msg-dots'), { opacity: 0, duration: 0.3 }, '+=0.2')
      .to(q('.msg-dots'), { opacity: 0, height: 0, marginTop: 0, padding: 0, duration: 0.3 }, '+=0.9')
      .from(q('.msg-r'), { y: 20, opacity: 0, scale: 0.9, transformOrigin: '0% 100%', duration: 0.5, ease: 'back.out(2)' });
    // Petit Pois suit le pointeur (souris) / flotte doucement (tactile)
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const m = q('.mascot')[0];
    if (fine) {
      const mx = gsap.quickTo(m, 'x', { duration: 0.8, ease: 'power3.out' }); const my = gsap.quickTo(m, 'y', { duration: 0.8, ease: 'power3.out' });
      const move = rafThrottle((e) => { const r = ref.current.getBoundingClientRect(); mx(((e.clientX - r.left) / r.width - 0.5) * 30); my(((e.clientY - r.top) / r.height - 0.5) * 24); });
      ref.current.addEventListener('pointermove', move);
      return () => { move.cancel(); ref.current?.removeEventListener('pointermove', move); };
    }
    gsap.to(m, { y: -12, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    return undefined;
  }, { scope: ref });
  return (
    <section ref={ref} className="section relative bg-fi-deep text-white overflow-hidden">
      <div aria-hidden className="absolute inset-0 opacity-80"><MicroCanvas api={micro} /></div>
      <div aria-hidden className="pointer-events-none absolute inset-0"><div className="grain h-full" /></div>
      <div className="wrap relative grid gap-10 md:grid-cols-12 md:items-center">
        <div className="md:col-span-5 flex justify-center">
          {/* Bulle de culture en verre : Petit Pois flotte au centre, des microbes gravitent autour */}
          <div className="pois-bubble group relative grid h-56 w-56 place-items-center rounded-full md:h-72 md:w-72">
            <span aria-hidden className="absolute inset-0 rounded-full bg-gradient-to-br from-white/15 via-white/[0.04] to-fi-accent/10 ring-1 ring-white/20 backdrop-blur-sm shadow-[inset_0_2px_30px_rgb(255_255_255/0.12),0_30px_80px_-30px_rgb(var(--fi-accent)/0.5)]" />
            <span aria-hidden className="absolute inset-[8%] rounded-full border border-dashed border-white/15 animate-[spin_30s_linear_infinite]" />
            <span aria-hidden className="pois-halo absolute inset-[22%] rounded-full bg-fi-accent/20 blur-2xl" />
            {[0, 1, 2].map((k) => (
              <span key={k} aria-hidden className="pois-orbit absolute inset-0" style={{ animationDuration: `${9 + k * 4}s`, animationDirection: k % 2 ? 'reverse' : 'normal', inset: `${k * 7}%` }}>
                <span className={`absolute left-1/2 top-0 -translate-x-1/2 rounded-full ${k === 1 ? 'h-2.5 w-5 bg-fi-light' : 'h-3 w-3 bg-fi-accent'} shadow-[0_0_12px_rgb(var(--fi-accent))]`} />
              </span>
            ))}
            <span aria-hidden className="absolute left-[14%] top-[18%] h-6 w-12 -rotate-[30deg] rounded-full bg-white/25 blur-[2px]" />
            <img {...img('petit_pois')} alt="Petit Pois" width={320} height={320} loading="lazy" decoding="async" data-fx-off className="mascot relative w-28 md:w-40 drop-shadow-[0_18px_30px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105" />
          </div>
        </div>
        <div className="md:col-span-7">
          <SectionHeader dark kicker={t('pois_kicker')} title={t('pois_titre')} text={t('pois_texte')} />
          <div className="chat mt-8 max-w-md space-y-2.5" aria-hidden>
            <p className="msg-q ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-fi-accent px-4 py-2.5 text-sm text-fi-deep">{t('pois_quick_1')}</p>
            <p className="msg-dots w-fit rounded-2xl bg-white/10 px-4 py-3"><span className="typing-dot inline-block h-1.5 w-1.5 rounded-full bg-white/70" /> <span className="typing-dot inline-block h-1.5 w-1.5 rounded-full bg-white/70" /> <span className="typing-dot inline-block h-1.5 w-1.5 rounded-full bg-white/70" /></p>
            <p className="msg-r w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-white/10 px-4 py-2.5 text-sm text-white/90 backdrop-blur">{t('pois_demo_r')}</p>
          </div>
          <button type="button" onClick={() => openPois()} className="mt-8 btn-accent">{t('pois_bouton')} <ArrowRight size={18} aria-hidden /></button>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Blog : mise en page éditoriale — un article à la une, deux à côté.
// ---------------------------------------------------------------------------
function BlogTeaser() {
  const { t, p, L, lang } = useLang();
  const { listes } = useSite();
  const list = vis(listes.blog).slice(0, 3);
  const ref = useReveal([list.length]);
  if (!list.length) return null;
  return (
    <section ref={ref} className="section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader kicker={t('nav_blog')} title={t('blog_titre')} />
          <Link to={p('/blog')} className="reveal btn-ghost">{t('nav_blog')} <ArrowRight size={16} aria-hidden /></Link>
        </div>
        <ul className="mt-10 grid gap-5 lg:grid-cols-2 lg:grid-rows-2">
          {list.map((b, i) => (
            <li key={b.id} className={`reveal card overflow-hidden group ${i === 0 ? 'lg:row-span-2' : ''}`}>
              <a href={b.lien} target="_blank" rel="noreferrer" className={`flex h-full ${i === 0 ? 'flex-col' : 'flex-col sm:flex-row'}`}>
                <div className={`relative overflow-hidden ${i === 0 ? 'aspect-[16/10]' : 'aspect-[16/9] sm:aspect-auto sm:w-2/5 shrink-0'}`}>
                  {b.image ? <img src={imgSrc(b.image)} alt="" width={900} height={506} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" /> : <div className="relative flex h-full min-h-[12rem] items-center justify-center bg-gradient-to-br from-fi-mint to-[#f3ead9]"><Petri seed={b.id?.length || 7} className="w-1/2 max-w-[16rem]" icon={<Icon name="mic" className="h-full w-full items-center justify-center text-fi-dark" size="h-3/5 w-3/5" />} /></div>}
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-fi-dark backdrop-blur">{L(b.categorie)}</span>
                </div>
                <div className={`flex flex-1 flex-col ${i === 0 ? 'p-6 md:p-8' : 'p-5'}`}>
                  <p className="text-xs font-semibold text-fi-primary">{fmtDate(b.date, lang)}</p>
                  <h3 className={`mt-2 font-display font-semibold text-fi-dark leading-snug ${i === 0 ? 'text-2xl md:text-3xl' : 'text-lg'}`}>{L(b.titre)}</h3>
                  <p className={`mt-2 text-sm text-fi-text/70 ${i === 0 ? 'line-clamp-3' : 'line-clamp-2'}`}>{L(b.texte)}</p>
                  <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-fi-primary transition-[gap] group-hover:gap-2.5">{t('decouvrir')} <ArrowUpRight size={16} aria-hidden /></span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  const { t, L } = useLang();
  const site = useSite();
  const scope = useRef(null);
  const faq = vis(site.listes.faq);
  return (
    <div ref={scope}>
      <SEO title={t('seo_titre_accueil')} description={t('seo_accueil')} path="/" jsonLd={[{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.slice(0, 6).map((f) => ({ '@type': 'Question', name: L(f.question), acceptedAnswer: { '@type': 'Answer', text: L(f.reponse) } })) }]} />
      <Hero />
      <Services />
      <Process />
      <Realisations />
      <Performance />
      <Partenaires />
      <PoisSection />
      <BlogTeaser />
    </div>
  );
}
