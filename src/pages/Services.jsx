import { useEffect } from 'react';
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO, { useSiteUrl } from '../components/SEO';
import Icon, { SERVICE_ICON } from '../components/Icons';
import { Sieve, Loupe, Plot, Terrain } from '@lucasmarkes/hairline/react';

// Une figure au trait par service (bibliothèque Hairline) : elle réagit au pointeur et reste immobile sinon.
const FIGURES = {
  diagnostics: { C: Sieve, label: { fr: 'Colonne de tamis de laboratoire : le pointeur soulève un tamis', en: 'Stack of laboratory sieves: the pointer lifts one sieve', es: 'Columna de tamices de laboratorio: el puntero levanta un tamiz' } },
  microbiologie: { C: Loupe, label: { fr: 'Loupe de laboratoire que le pointeur déplace sur une feuille', en: 'Laboratory loupe the pointer moves across a sheet', es: 'Lupa de laboratorio que el puntero desplaza sobre una hoja' } },
  biosolutions: { C: Plot, label: { fr: 'Graphique en barres dont les barres se lèvent sous le pointeur', en: 'Bar chart whose bars rise under the pointer', es: 'Gráfico de barras cuyas barras se elevan bajo el puntero' } },
  phytomanagement: { C: Terrain, label: { fr: 'Relief de terrain qui se soulève autour du pointeur', en: 'Terrain relief rising around the pointer', es: 'Relieve del terreno que se eleva alrededor del puntero' } },
};
import { PageHero } from '../components/ui';
import { useLang } from '../i18n/LangProvider';
import { useSite } from '../site/SiteProvider';
import { openPois } from '../lib/pois';
import { Slideshow } from '../components/media';
import { SERVICE_PHOTOS } from '../data/site';

export default function Services() {
  const { t, p, L, lang } = useLang();
  const { listes } = useSite();
  const base = useSiteUrl();
  const { hash } = useLocation();
  const { service: slug } = useParams();
  const navigate = useNavigate();
  const services = listes.services.filter((s) => s.visible !== false);
  const known = (id) => services.some((s) => s.id === id);
  // Chaque service a sa propre adresse (/services/diagnostics…) : titre, description et données structurées propres.
  // /services affiche le premier service. Les anciens liens /services#diagnostics sont renvoyés vers la nouvelle adresse.
  const active = services.find((s) => s.id === slug) || services[0];
  const pathOf = (s) => `/services/${s.id}`;
  useEffect(() => { const id = hash.slice(1); if (!slug && id && known(id)) navigate(p(`/services/${id}`), { replace: true, state: { keepScroll: true } }); }, [hash, slug]); // eslint-disable-line react-hooks/exhaustive-deps
  if (slug && !known(slug)) return <Navigate to={p('/services')} replace />;

  const ld = (s) => ({ '@context': 'https://schema.org', '@type': 'Service', name: L(s.titre), description: L(s.resume), serviceType: L(s.titre), provider: { '@id': `${base}/#org` }, areaServed: 'FR', url: `${base}${p(pathOf(s))}` });
  const crumbs = [{ name: t('nav_accueil'), path: '/' }, { name: t('nav_services'), path: '/services' }];

  return (
    <>
      {slug
        ? <SEO title={t(`seo_titre_service_${active.id}`) || L(active.titre)} description={L(active.resume)} path={pathOf(active)} jsonLd={[ld(active)]} breadcrumb={[...crumbs, { name: L(active.titre), path: pathOf(active) }]} />
        : <SEO title={t('seo_titre_services')} description={t('seo_services')} path="/services" jsonLd={services.map(ld)} breadcrumb={crumbs} />}
      <PageHero variant="petri" title={slug ? L(active.titre) : t('services_page_titre')} text={slug ? L(active.resume) : t('services_page_texte')} />

      <div className="wrap -mt-8 relative z-[1]">
        {/* Onglets des services : de vrais liens, une adresse par service */}
        <nav aria-label="Services" className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
          {services.map((s) => (
            <Link key={s.id} to={p(pathOf(s))} state={{ keepScroll: true }} aria-current={s.id === active.id ? 'page' : undefined}
              className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors min-h-[44px] inline-flex items-center gap-2 ${s.id === active.id ? 'bg-fi-accent text-fi-deep shadow-leaf' : 'bg-white border border-fi-light text-fi-dark hover:bg-fi-mint'}`}>
              <Icon name={SERVICE_ICON[s.id]} emoji={s.emoji} size="h-5 w-5" />{L(s.titre)}
            </Link>
          ))}
        </nav>
      </div>

      {active && (
        <section id={active.id} className="section !pt-12" key={active.id}>
          <div className="wrap grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {!slug && (
                <div className="flex items-center gap-4">
                  <Icon name={SERVICE_ICON[active.id]} emoji={active.emoji} tile="light" className="h-20 w-20" size="h-11 w-11" />
                  <h2 className="text-display-md">{L(active.titre)}</h2>
                </div>
              )}
              <p className={`${slug ? '' : 'mt-6 '}text-justify text-lg leading-relaxed text-fi-text/80`}>{L(active.intro)}</p>
              <ul className="mt-8 space-y-4">
                {active.points.map((pt, i) => (
                  <li key={i} className="card p-5 flex gap-4">
                    <Icon emoji={pt.emoji} tile="light" className="h-12 w-12" size="h-7 w-7" />
                    <div><h3 className="font-display font-semibold text-fi-dark">{L(pt.titre)}</h3><p className="mt-1 text-justify text-sm text-fi-text/75 leading-relaxed">{L(pt.texte)}</p></div>
                  </li>
                ))}
              </ul>
              {SERVICE_PHOTOS[active.id] && <Slideshow className="mt-8 rounded-3xl" slides={SERVICE_PHOTOS[active.id].map((ph) => ({ image: ph.image, alt: L(ph.legende), legende: L(ph.legende) }))} />}
            </div>
            <aside className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-5">
              {active.stats?.length > 0 && <dl className={`grid gap-4 ${active.stats.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                {active.stats.map((st, i) => (
                  <div key={i} className="card p-5 text-center"><dd className="font-display text-3xl font-semibold text-fi-primary">{st.valeur}</dd><dt className="mt-1 text-sm text-fi-text/70">{L(st.label)}</dt></div>
                ))}
              </dl>}
              <div className="card p-6 deep-live text-white border-none grain">
                <p className="text-sm text-white/75">{t('contact_devis_24h')}</p>
                <Link to={p('/contact')} state={{ subject: 'devis', service: active.id }} className="mt-4 btn-accent w-full">{L(active.cta)} <ArrowRight size={16} aria-hidden /></Link>
                <button type="button" onClick={() => openPois(lang === 'fr' ? `Je voudrais en savoir plus sur : ${L(active.titre)}` : lang === 'en' ? `I'd like to know more about: ${L(active.titre)}` : `Quisiera saber más sobre: ${L(active.titre)}`)} className="mt-2 btn-light w-full">{t('hero_bouton_2')}</button>
              </div>
              {FIGURES[active.id] && (() => { const { C, label } = FIGURES[active.id]; return <C key={active.id} theme="light" intensity={0.6} aria-label={label[lang] || label.fr} className="svc-figure hidden lg:block mx-auto w-full max-w-[22rem]" />; })()}
            </aside>
          </div>

          <div className="wrap mt-16">
            <h2 className="text-display-sm">{t('services_autres')}</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.filter((s) => s.id !== active.id).map((s) => (
                <li key={s.id}>
                  <Link to={p(pathOf(s))} className="card block h-full w-full text-left p-5 hover:shadow-leaf transition-shadow">
                    <Icon name={SERVICE_ICON[s.id]} emoji={s.emoji} tile="light" className="h-12 w-12" size="h-7 w-7" />
                    <h3 className="mt-2 font-display font-semibold text-fi-dark">{L(s.titre)}</h3>
                    <p className="mt-1 text-sm text-fi-text/70 line-clamp-2">{L(s.resume)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

    </>
  );
}
