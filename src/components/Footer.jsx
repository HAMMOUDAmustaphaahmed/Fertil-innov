// Pied de page : dégradé vert foncé → vert clair avec courbes de niveau, trois colonnes aérées (contact, menu,
// réseaux), herbe au-dessus de la ligne du copyright.
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Linkedin, MapPin, Phone, Mail } from 'lucide-react';
import { ScrollTrigger } from '../lib/gsap';
import { useLang } from '../i18n/LangProvider';
import { useSite, useImage } from '../site/SiteProvider';
import { getLenis } from '../hooks/useSmoothScroll';

export default function Footer() {
  const { t, p, path } = useLang();
  const site = useSite();
  const img = useImage();
  const e = site.entreprise;
  // Retour en haut : en fin de course, ScrollTrigger est resynchronisé et le hero vérifie son état (voir reconcile)
  const toTop = () => {
    const done = () => { ScrollTrigger.update(); window.dispatchEvent(new Event('fi:scrolled-top')); };
    const l = getLenis();
    if (l) l.scrollTo(0, { onComplete: done });
    else { window.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(done, 1200); }
  };
  const ref = useRef(null);
  const onContact = path.replace(/\/$/, '') === '/contact';

  return (
    <div ref={ref} className="mt-8">
      <footer className="f-foot relative overflow-hidden text-white">
        <div aria-hidden className="pointer-events-none absolute inset-0"><div className="grain h-full" /></div>

        <div className={`wrap relative pb-6 ${!onContact ? 'pt-16' : 'pt-48'}`}>
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <img {...img('logo_rond')} alt={site.nom} width={112} height={112} className="h-28 w-28 rounded-full bg-white object-contain ring-4 ring-white/15 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.45)]" loading="lazy" decoding="async" />
              <p className="mt-6 max-w-sm font-display text-xl leading-snug text-white">{t('footer_accroche')}</p>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-white text-base font-semibold mb-5">{t('nav_contact')}</h3>
              <address className="not-italic text-sm text-white/85 space-y-3">
                <p className="flex gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0 text-[#dcf3b0]" aria-hidden /><span><strong className="block font-semibold text-white">{t('footer_siege')} :</strong>{e.adresse}<br />{e.codePostal} {e.ville}, {e.pays}</span></p>
                {e.labo && <p className="flex gap-2.5"><MapPin size={16} className="mt-0.5 shrink-0 text-[#dcf3b0]" aria-hidden /><span><strong className="block font-semibold text-white">{t('footer_labo')} :</strong>{e.labo.adresse}<br />{e.labo.codePostal} {e.labo.ville}, {e.pays}</span></p>}
                <p className="flex gap-2.5"><Phone size={16} className="mt-0.5 shrink-0 text-[#dcf3b0]" aria-hidden /><span><a href={`tel:${e.telephone.replace(/\s/g, '')}`} className="hover:text-[#dcf3b0]">{e.telephone}</a><br /><a href={`tel:${e.mobile.replace(/\s/g, '')}`} className="hover:text-[#dcf3b0]">{e.mobile}</a></span></p>
                <p className="flex gap-2.5"><Mail size={16} className="mt-0.5 shrink-0 text-[#dcf3b0]" aria-hidden /><a href={`mailto:${e.email}`} className="hover:text-[#dcf3b0] [overflow-wrap:anywhere]">{e.email.split('@')[0]}@<wbr />{e.email.split('@')[1]}</a></p>
              </address>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-display text-white text-base font-semibold mb-5">{t('footer_menu')}</h3>
              <ul className="space-y-3 text-sm text-white/85">
                <li><Link to={p('/qui-sommes-nous')} className="hover:text-[#dcf3b0] transition-colors">{t('nav_qui')}</Link></li>
                <li><Link to={p('/expertise')} className="hover:text-[#dcf3b0] transition-colors">{t('nav_expertise')}</Link></li>
                <li><Link to={p('/services')} className="hover:text-[#dcf3b0] transition-colors">{t('nav_services')}</Link></li>
                <li><Link to={p('/realisations')} className="hover:text-[#dcf3b0] transition-colors">{t('nav_realisations')}</Link></li>
                <li><Link to={p('/formations')} className="hover:text-[#dcf3b0] transition-colors">{t('nav_formations')}</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-display text-white text-base font-semibold mb-5">{t('footer_suivez')}</h3>
              <a href={e.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-sm text-white/85 hover:text-[#dcf3b0] transition-colors">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10"><Linkedin size={18} aria-hidden /></span> LinkedIn
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/20 pt-6 text-xs text-white">
            <p>© {new Date().getFullYear()} {site.nom}. {t('footer_droits')} · <Link to={p('/mentions-legales')} className="underline underline-offset-2 hover:text-[#dcf3b0]">{t('nav_mentions')}</Link></p>
            <button type="button" onClick={toTop} className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-2 hover:bg-white/20 transition-colors min-h-[40px]">{t('footer_haut')} <ArrowUp size={14} aria-hidden /></button>
          </div>
        </div>
        {/* Herbe tout en bas de la page, qui pousse depuis le bord inférieur */}
        <div aria-hidden className="f-grass pointer-events-none relative h-8 w-full" />
      </footer>
    </div>
  );
}
