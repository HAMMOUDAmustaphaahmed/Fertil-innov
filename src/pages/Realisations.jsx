// Page « Nos réalisations » : trois familles (réhabilitation écologique, agriculture régénérative, innovation
// continue). Chaque projet : un texte court, la mission, et ses photos (diaporama), avant / après ou vidéo.
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ClipboardCheck } from 'lucide-react';
import SEO from '../components/SEO';
import { PageHero } from '../components/ui';
import ReferenceTerrain from '../components/ReferenceTerrain';
import { Slideshow, AvantApresSlideshow, VideoFacade } from '../components/media';
import { useLang } from '../i18n/LangProvider';
import { useReveal } from '../hooks/useReveal';
import { imgSrc } from '../site/SiteProvider';
import { FAMILLES, RECHERCHE } from '../data/realisations';

function Projet({ projet, index, flip }) {
  const { t, L } = useLang();
  const slides = (projet.photos || []).map((ph) => ({ image: ph.image, video: ph.video, fit: ph.fit, alt: L(ph.legende), legende: L(ph.legende) }));
  return (
    <article id={projet.id} className="reveal scroll-mt-28 grid gap-8 lg:grid-cols-12 lg:items-start">
      <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
        <p className="font-display text-5xl font-bold leading-none text-fi-accent tabular-nums">{String(index + 1).padStart(2, '0')}</p>
        <h3 className="mt-3 text-display-sm">{L(projet.titre)}</h3>
        <p className="mt-4 text-justify leading-relaxed text-fi-text/80">{L(projet.texte)}</p>
        {projet.mission && (
          <div className="mt-5 rounded-2xl border border-fi-light bg-fi-mint/60 p-5">
            <p className="flex items-center gap-2 text-sm font-semibold text-fi-primary"><ClipboardCheck size={17} aria-hidden /> {t('real_mission')}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-fi-text/80">{L(projet.mission)}</p>
          </div>
        )}
      </div>
      <div className={`lg:col-span-7 space-y-4 ${flip ? 'lg:order-1' : ''}`}>
        {projet.video && <VideoFacade id={projet.video.id} titre={projet.video.titre} poster={projet.video.poster} label={t('real_video')} note={t('real_video_note')} lien={t('real_video_lien')} />}
        {projet.avantApres && <AvantApresSlideshow pairs={projet.avantApres} avant={t('real_avant')} apres={t('real_apres')} alt={L(projet.titre)} className="rounded-3xl" ratio="aspect-[16/8]" />}
        {!projet.reference && slides.length > 0 && <Slideshow slides={slides} className="rounded-3xl" />}
      </div>
      {/* Projet de référence : présentation et vidéo, puis frise et indicateurs, puis les photos */}
      {projet.reference && (
        <div className="space-y-6 lg:order-3 lg:col-span-12">
          <ReferenceTerrain />
          {slides.length > 0 && <Slideshow slides={slides} className="mx-auto max-w-4xl rounded-3xl" />}
        </div>
      )}
    </article>
  );
}

/** Projet de recherche collaboratif : période, texte, financement, partenaires, liens ; logo et photos s'il y en a. */
function ProjetRecherche({ projet }) {
  const { t, L } = useLang();
  const slides = (projet.photos || []).map((ph) => ({ image: ph.image, video: ph.video, fit: ph.fit, alt: L(ph.legende), legende: L(ph.legende) }));
  const media = slides.length > 0;
  return (
    <li id={projet.id} className={`reveal scroll-mt-28 rounded-3xl border border-fi-light bg-white p-6 md:p-8 ${media ? 'lg:col-span-2 grid gap-8 lg:grid-cols-12 lg:items-center' : ''}`}>
      <div className={media ? 'lg:col-span-6' : ''}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-fi-primary tabular-nums">{projet.periode}</p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-fi-dark">{projet.nom}</h3>
          </div>
          {projet.logo && <img src={imgSrc(projet.logo)} alt={`Logo ${projet.nom}`} width={240} height={96} loading="lazy" decoding="async" className="h-16 w-auto max-w-[45%] shrink-0 rounded-xl object-contain" />}
        </div>
        {projet.texte && <p className="mt-4 leading-relaxed text-fi-text/80">{L(projet.texte)}</p>}
        <dl className="mt-5 space-y-3 text-sm">
          <div><dt className="font-semibold text-fi-dark">{t('real_financement')}</dt><dd className="mt-0.5 text-fi-text/75">{projet.financement}</dd></div>
          <div><dt className="font-semibold text-fi-dark">{t('real_partenariat')}</dt><dd className="mt-0.5 leading-relaxed text-fi-text/75">{projet.partenaires}</dd></div>
        </dl>
        {projet.liens && (
          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {projet.liens.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-fi-primary underline-offset-4 hover:underline">{L(l.label)} <ArrowUpRight size={15} aria-hidden /></a>)}
          </p>
        )}
      </div>
      {media && <div className="lg:col-span-6"><Slideshow slides={slides} className="rounded-2xl" /></div>}
    </li>
  );
}

export default function Realisations() {
  const { t, p, L } = useLang();
  const ref = useReveal();
  return (
    <>
      <SEO title={t('seo_titre_realisations')} description={t('seo_realisations')} path="/realisations" breadcrumb={[{ name: t('nav_accueil'), path: '/' }, { name: t('nav_realisations'), path: '/realisations' }]} />
      <PageHero variant="contours" title={t('real_page_titre')} text={t('real_page_texte')} image="/images/real-versant-revegetalise.webp">
        <nav aria-label={t('real_page_titre')} className="mt-8 flex flex-wrap gap-2">
          {[...FAMILLES, RECHERCHE].map((f) => <a key={f.id} href={`#${f.id}`} className="rounded-full bg-white/10 px-3.5 py-2 text-sm text-white/90 hover:bg-white hover:text-fi-deep transition-colors min-h-[40px] inline-flex items-center gap-2"><span className="font-display font-semibold text-fi-accent">{f.lettre}</span>{L(f.titre).split(' : ')[0]}</a>)}
        </nav>
      </PageHero>

      <div ref={ref}>
        <section className="pt-16 md:pt-20">
          <div className="wrap reveal max-w-4xl">
            <h2 className="text-display-md">{t('real_intro_titre')}</h2>
            <p className="mt-4 text-lg leading-relaxed text-fi-text/80">{t('real_intro_texte')}</p>
          </div>
        </section>
        {FAMILLES.map((f, k) => (
          <section key={f.id} id={f.id} className={`section scroll-mt-24 ${k % 2 ? 'bg-fi-mint/50' : ''}`}>
            <div className="wrap">
              <div className="reveal flex items-center gap-4">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-fi-deep font-display text-2xl font-bold text-fi-accent">{f.lettre}</span>
                <h2 className="text-display-md">{L(f.titre)}</h2>
              </div>
              <div className="mt-12 space-y-16 md:space-y-20">
                {f.projets.map((projet, i) => <Projet key={projet.id} projet={projet} index={i} flip={i % 2 === 1} />)}
              </div>
            </div>
          </section>
        ))}

        <section id={RECHERCHE.id} className="section scroll-mt-24">
          <div className="wrap">
            <div className="reveal flex items-center gap-4">
              <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-fi-deep font-display text-2xl font-bold text-fi-accent">{RECHERCHE.lettre}</span>
              <h2 className="text-display-md">{L(RECHERCHE.titre)}</h2>
            </div>
            <p className="reveal mt-5 max-w-3xl text-lg leading-relaxed text-fi-text/80">{L(RECHERCHE.texte)}</p>
            <ul className="mt-10 grid grid-flow-row-dense gap-5 lg:grid-cols-2">
              {RECHERCHE.projets.map((x) => <ProjetRecherche key={x.id} projet={x} />)}
            </ul>

            <div className="reveal mt-16 rounded-3xl deep-live text-white grain p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1"><h2 className="text-display-sm !text-white">{t('real_cta_titre')}</h2><p className="mt-2 text-white/75">{t('real_cta_texte')}</p></div>
              <Link to={p('/contact')} state={{ subject: 'devis' }} className="btn-accent shrink-0">{t('nav_bouton_2')} <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
