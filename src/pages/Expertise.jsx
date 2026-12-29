// Page « Expertise » (anciennement « Activités », l'ancienne adresse /activites y redirige) : quatre domaines en
// cartes ; chaque carte ouvre une fenêtre avec un diaporama de photos (ou des paires avant / après), le texte
// complet et, pour la biofertilisation, la gamme de produits.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { X, ArrowRight, Check, Sprout } from 'lucide-react';
import SEO from '../components/SEO';
import { PageHero } from '../components/ui';
import { Slideshow, AvantApresSlideshow } from '../components/media';
import { useLang } from '../i18n/LangProvider';
import { useSite, imgSrc } from '../site/SiteProvider';
import { useReveal } from '../hooks/useReveal';
import { setScrollLocked } from '../hooks/useSmoothScroll';

export default function Expertise() {
  const { t, p, L } = useLang();
  const { listes, images } = useSite();
  const list = listes.activites.filter((a) => a.visible !== false);
  const [open, setOpen] = useState(null);
  const ref = useReveal([list.length]);
  const active = list.find((a) => a.id === open);
  const pic = (a) => images[`activite_${a.id}`] || imgSrc(a.image);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(null); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    setScrollLocked(true); // Lenis ne doit plus faire défiler la page derrière la fenêtre
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; setScrollLocked(false); };
  }, [open]);

  const media = (a) => {
    if (a.avantApres?.length) return <AvantApresSlideshow pairs={a.avantApres} avant={t('real_avant')} apres={t('real_apres')} alt={L(a.titre)} ratio="aspect-[2/1]" className="rounded-t-3xl" />;
    if (a.images?.length) return <Slideshow slides={a.images.map((name, i) => ({ image: name, alt: `${L(a.titre)} — ${t('activites_photo')} ${i + 1}` }))} ratio="aspect-[2/1]" className="rounded-t-3xl" />;
    return <img src={pic(a)} alt="" width={1000} height={500} className="aspect-[2/1] w-full object-cover rounded-t-3xl" />;
  };

  return (
    <>
      <SEO title={t('seo_titre_expertise')} description={t('seo_activites')} path="/expertise" breadcrumb={[{ name: t('nav_accueil'), path: '/' }, { name: t('nav_expertise'), path: '/expertise' }]} />
      <PageHero variant="dna" title={t('activites_titre')} text={t('activites_texte')} />

      <section ref={ref} className="section">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <div className="reveal card p-6 bg-fi-mint/60">
              <h2 className="text-display-sm flex items-center gap-2.5"><Sprout size={22} strokeWidth={1.75} className="shrink-0 text-fi-primary" aria-hidden />{t('activites_sidebar_titre')}</h2>
              <ul className="mt-5 space-y-3">
                {['activites_sidebar_1', 'activites_sidebar_2', 'activites_sidebar_3'].map((k) => <li key={k} className="flex gap-2 text-sm"><Check size={16} className="mt-0.5 shrink-0 text-fi-primary" aria-hidden />{t(k)}</li>)}
              </ul>
              <Link to={p('/contact')} state={{ subject: 'devis' }} className="mt-6 btn-primary w-full">{t('activites_sidebar_bouton')}</Link>
            </div>
          </aside>
          <ul className="lg:col-span-8 grid gap-5 sm:grid-cols-2">
            {list.map((a) => (
              <li key={a.id} id={a.id} className="reveal scroll-mt-28">
                <button type="button" onClick={() => setOpen(a.id)} className="card h-full w-full text-left overflow-hidden group hover:shadow-leaf transition-shadow duration-300" aria-haspopup="dialog">
                  <img src={pic(a)} alt="" width={800} height={450} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" />
                  <div className="p-5">
                    <h3 className="text-display-sm">{L(a.titre)}</h3>
                    <ul className="mt-3 space-y-1.5 text-sm text-fi-text/75">{a.points.map((pt, i) => <li key={i}>· {L(pt)}</li>)}</ul>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-fi-primary">{t('activites_explorer')} <ArrowRight size={16} aria-hidden /></span>
                  </div>
                </button>
                {/* Détail complet toujours présent dans le HTML (SEO / IA), replié visuellement */}
                <div className="sr-only"><h4>{L(a.sousTitre)}</h4><p>{L(a.texte)}</p>{a.produits?.map((x) => <p key={x.nom}>{x.nom} : {L(x.type)} — {L(x.texte)}</p>)}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AnimatePresence>
        {active && (
          <m.div key="overlay" className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-fi-deep/70 backdrop-blur-sm p-0 sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <m.div role="dialog" aria-modal="true" aria-labelledby="act-title" onClick={(e) => e.stopPropagation()} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              data-lenis-prevent className="w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto overscroll-contain rounded-t-3xl sm:rounded-3xl bg-white shadow-leaf">
              <div className="relative">
                {media(active)}
                <button type="button" onClick={() => setOpen(null)} aria-label={t('a11y_fermer')} className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-fi-dark hover:bg-white"><X /></button>
              </div>
              <div className="p-6 md:p-8">
                <h2 id="act-title" className="text-display-md">{L(active.titre)}</h2>
                <h3 className="mt-3 font-display text-lg font-semibold text-fi-primary">{L(active.sousTitre)}</h3>
                <p className="mt-3 text-justify leading-relaxed text-fi-text/80">{L(active.texte)}</p>
                {active.produits?.length > 0 && (
                  <div className="mt-6">
                    <h3 className="font-display text-lg font-semibold text-fi-dark">{t('activites_produits')}</h3>
                    <ul className="mt-3 grid gap-3 sm:grid-cols-3">
                      {active.produits.map((x) => (
                        <li key={x.nom} className="rounded-2xl bg-fi-mint p-4">
                          <p className="font-display font-semibold text-fi-primary">{x.nom}</p>
                          <p className="text-xs font-semibold text-fi-dark">{L(x.type)}</p>
                          <p className="mt-1.5 text-sm leading-snug text-fi-text/75">{L(x.texte)}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <Link to={p('/contact')} state={{ subject: active.id === 'innovation' ? 'info' : 'devis' }} className="mt-6 btn-primary">{t(active.id === 'innovation' ? 'activites_rd_bouton' : 'activites_devis')} <ArrowRight size={16} aria-hidden /></Link>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
