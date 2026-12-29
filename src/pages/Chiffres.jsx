import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import { PageHero, Counter, SectionHeader } from '../components/ui';
import { useLang } from '../i18n/LangProvider';
import { useSite, imgSrc, useFacts, FACTS, factValue } from '../site/SiteProvider';
import { useReveal } from '../hooks/useReveal';
import MapFrance from '../components/MapFrance';
import { SITES, SITES_OUTREMER } from '../data/realisations';

export default function Chiffres() {
  const { t, p, L } = useLang();
  const { listes } = useSite();
  const facts = useFacts();
  const ref = useReveal();
  const big = [
    // Compteurs tirés du contenu du site (mêmes valeurs que sur l'accueil).
    ...FACTS.filter(([f]) => f !== 'realisations').map(([f, k]) => ({ ...factValue(f, facts), k })),
  ];
  const kpis = [
    // Indicateurs suivis sur chaque projet : aucun pourcentage n'est annoncé, les résultats dépendent du site
    // et se mesurent par comparaison (avant / après, témoin non traité).
    { k: 'chiffres_rendement', n: 'chiffres_rendement_note' },
    { k: 'chiffres_eau', n: 'chiffres_eau_note' },
    { k: 'chiffres_biodiv', n: 'chiffres_biodiv_note' },
    { k: 'chiffres_co2', n: 'chiffres_co2_note' },
  ];
  const real = listes.realisations.filter((r) => r.visible !== false);
  return (
    <>
      <SEO title={t('seo_titre_chiffres')} description={t('seo_chiffres')} path="/chiffres" breadcrumb={[{ name: t('nav_accueil'), path: '/' }, { name: t('nav_chiffres'), path: '/chiffres' }]} />
      <PageHero variant="data" title={t('chiffres_titre')} text={t('chiffres_texte')} image="/images/sol-profil.webp" />
      <section ref={ref} className="section">
        <div className="wrap">
          <dl className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {big.map((b) => (
              <div key={b.k} className="reveal card p-6 text-center">
                <dd className="font-display text-4xl md:text-5xl font-semibold text-fi-primary"><Counter value={b.v} prefix={b.prefix} /></dd>
                <dt className="mt-2 text-sm text-fi-text/70">{t(b.k)}</dt>
              </div>
            ))}
          </dl>
          <dl className="mt-6 grid gap-5 md:grid-cols-2">
            {kpis.map((k) => (
              <div key={k.k} className="reveal card p-6 md:p-8 bg-fi-mint/50">
                <p className="kicker mb-1">{t('chiffres_indicateur')}</p>
                <dt className="font-display text-lg font-semibold text-fi-dark">{t(k.k)}</dt>
                <dd className="mt-1 text-sm text-fi-text/70">{t(k.n)}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-20">
            <SectionHeader kicker={t('chiffres_carte_kicker')} title={t('chiffres_carte_titre')} text={t('chiffres_carte_texte')} />
            <div className="reveal mt-8 grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-8"><MapFrance /></div>
              <div className="lg:col-span-4">
                <ul className="flex flex-wrap gap-2 text-sm">
                  {[...SITES.map(([nom]) => nom), ...SITES_OUTREMER].map((nom) => <li key={nom} className="rounded-full border border-fi-light bg-white px-3 py-1.5 text-fi-dark">{nom}</li>)}
                </ul>
                <p className="mt-4 text-xs text-fi-text/55">{t('chiffres_carte_note')}</p>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <SectionHeader kicker={t('realisations_kicker')} title={t('chiffres_video_titre')} text={t('chiffres_video_texte')} />
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {real.map((r) => (
                <li key={r.id} className="reveal">
                  <Link to={`${p('/realisations')}#${r.id}`} className="group relative block overflow-hidden rounded-2xl">
                    <img src={imgSrc(r.image)} alt={L(r.titre)} width={600} height={450} loading="lazy" decoding="async" data-fx-off className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-fi-deep/90 to-transparent p-4 pt-10 text-white"><p className="text-xs text-fi-accent">{L(r.categorie)}</p><p className="font-display font-semibold leading-tight">{L(r.titre)}</p></div>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={p('/realisations')} className="reveal mt-8 btn-primary">{t('realisations_lien')} <ArrowRight size={16} aria-hidden /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
