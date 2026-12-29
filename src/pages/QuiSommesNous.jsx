// Page « Qui sommes-nous » : la présentation de l'entreprise (texte fourni par Fertil'Innov), ses photos de
// terrain et de laboratoire, puis des accès directs à l'expertise, aux services et aux réalisations.
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import SEO, { useSiteUrl } from '../components/SEO';
import { PageHero } from '../components/ui';
import { Slideshow } from '../components/media';
import { useLang } from '../i18n/LangProvider';
import { useSite, imgSrc } from '../site/SiteProvider';
import { useReveal } from '../hooks/useReveal';

const PHOTOS = ['real-avinieres-equipe', 'inoculation-pot', 'real-prelevement-sol', 'essai-serre-plateaux'];
// Accès directs : [adresse, clé du libellé, photo]
const SUITE = [
  ['/expertise', 'nav_expertise', 'nodules-racines'],
  ['/services', 'nav_services', 'pipette-labo-hd'],
  ['/realisations', 'nav_realisations', 'real-avinieres-apres'],
];

export default function QuiSommesNous() {
  const { t, p } = useLang();
  const { nom } = useSite();
  const ref = useReveal([]);
  const base = useSiteUrl();
  const jsonLd = [{ '@context': 'https://schema.org', '@type': 'AboutPage', name: t('qui_titre'), description: t('seo_qui'), mainEntity: { '@type': 'Organization', '@id': `${base}/#org`, name: nom } }];
  return (
    <>
      <SEO title={t('seo_titre_qui')} description={t('seo_qui')} path="/qui-sommes-nous" jsonLd={jsonLd} breadcrumb={[{ name: t('nav_accueil'), path: '/' }, { name: t('nav_qui'), path: '/qui-sommes-nous' }]} />
      <PageHero variant="network" kicker={t('qui_kicker')} title={t('qui_titre')} text={t('footer_description')} />

      <section ref={ref} className="section">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="reveal lg:col-span-5">
            <Slideshow className="rounded-[2rem] shadow-soft" ratio="aspect-[4/5]" slides={PHOTOS.map((image) => ({ image, alt: nom }))} />
          </div>
          <div className="lg:col-span-7">
            <p className="reveal kicker">{nom}</p>
            <div className="mt-4 space-y-5 text-justify text-[1.08rem] leading-relaxed text-fi-text/80">
              {['qui_p1', 'qui_p2', 'qui_p3'].map((k) => <p key={k} className="reveal">{t(k)}</p>)}
            </div>
            <div className="reveal mt-8 flex flex-wrap gap-3">
              <Link to={p('/expertise')} className="btn-primary">{t('qui_bouton')} <ArrowRight size={16} aria-hidden /></Link>
              <Link to={p('/contact')} className="btn-ghost">{t('nav_bouton_2')}</Link>
            </div>
          </div>
        </div>

        <ul className="wrap mt-20 grid gap-5 sm:grid-cols-3">
          {SUITE.map(([to, key, image]) => (
            <li key={to} className="reveal">
              <Link to={p(to)} className="group relative block overflow-hidden rounded-[1.75rem]">
                <img src={imgSrc(image)} alt="" width={600} height={450} loading="lazy" decoding="async" data-fx-off className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0c3a22]/90 via-[#0c3a22]/20 to-transparent" />
                <span className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 font-display text-xl font-semibold text-white">
                  {t(key)}
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-fi-accent text-fi-deep transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight size={18} aria-hidden /></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
