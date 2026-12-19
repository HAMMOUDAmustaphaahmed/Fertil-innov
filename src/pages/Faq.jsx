// FAQ : quatre questions en accordéon, puis un renvoi vers le contact. L'ancien « Guide des sols » (/sols,
// redirigé ici) a été retiré de la page à la demande du client : seules ces questions restent.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, m } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import Icon from '../components/Icons';
import { PageHero } from '../components/ui';
import { useLang } from '../i18n/LangProvider';
import { useSite } from '../site/SiteProvider';
import { useReveal } from '../hooks/useReveal';

export default function Faq() {
  const { t, p, L } = useLang();
  const { listes } = useSite();
  const list = listes.faq.filter((f) => f.visible !== false);
  const [open, setOpen] = useState(list[0]?.id || null);
  const ref = useReveal([list.length]);
  const jsonLd = [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map((f) => ({ '@type': 'Question', name: L(f.question), acceptedAnswer: { '@type': 'Answer', text: L(f.reponse) } })) }];
  return (
    <>
      <SEO title={t('seo_titre_faq')} description={t('seo_faq')} path="/faq" jsonLd={jsonLd} breadcrumb={[{ name: t('nav_accueil'), path: '/' }, { name: t('nav_faq'), path: '/faq' }]} />
      <PageHero variant="iris" title={t('faq_titre')} text={t('faq_texte')} />

      {/* 1. Questions fréquentes */}
      <section ref={ref} id="questions" className="section scroll-mt-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-3">
            {list.map((f) => {
              const isOpen = open === f.id;
              return (
                <article key={f.id} className={`card overflow-hidden transition-colors ${isOpen ? 'border-fi-primary/40' : ''}`}>
                  <h2>
                    <button type="button" onClick={() => setOpen(isOpen ? null : f.id)} aria-expanded={isOpen} aria-controls={`faq-${f.id}`} className="flex w-full items-center gap-4 p-5 md:p-6 text-left">
                      <Icon emoji={f.emoji} tile="light" className="h-11 w-11" size="h-6 w-6" />
                      <span className="flex-1 font-display text-lg font-semibold text-fi-dark leading-snug">{L(f.question)}</span>
                      <ChevronDown size={20} className={`shrink-0 text-fi-primary transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden />
                    </button>
                  </h2>
                  {/* La réponse reste dans le HTML (hidden) pour Google et les IA */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div key="a" id={`faq-${f.id}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                        <p className="px-5 md:px-6 pb-6 pl-[4.25rem] md:pl-[4.5rem] text-justify leading-relaxed text-fi-text/80 whitespace-pre-line">{L(f.reponse)}</p>
                      </m.div>
                    )}
                  </AnimatePresence>
                  {!isOpen && <p hidden>{L(f.reponse)}</p>}
                </article>
              );
            })}
          </div>
          <aside className="lg:col-span-4 lg:sticky lg:top-28 self-start">
            <div className="card p-6 deep-live text-white border-none grain">
              <h2 className="text-display-sm !text-white">{t('faq_autre')}</h2>
              <p className="mt-3 text-sm text-white/75 leading-relaxed">{t('faq_autre_texte')}</p>
              <Link to={p('/contact')} className="mt-5 btn-accent w-full">{t('nav_bouton_2')} <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
