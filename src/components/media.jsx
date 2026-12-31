// Médias des pages Expertise et Réalisations : diaporama de photos, paires avant / après, vidéo à la demande.
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, ArrowUpRight } from 'lucide-react';
import { imgSrc } from '../site/SiteProvider';
import { useLang } from '../i18n/LangProvider';

const DELAY = 4500;

/** Diaporama : fondu entre les photos, défilement automatique (suspendu au survol), flèches et points. */
export function Slideshow({ slides, className = '', ratio = 'aspect-[16/10]', fit = 'object-cover', auto = true }) {
  const { t } = useLang();
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  const n = slides.length;
  useEffect(() => { setI(0); }, [n]);
  useEffect(() => {
    if (!auto || hold || n < 2) return undefined;
    const id = setTimeout(() => setI((v) => (v + 1) % n), DELAY);
    return () => clearTimeout(id);
  }, [auto, hold, i, n]);
  if (!n) return null;
  const go = (d) => setI((v) => (v + d + n) % n);
  return (
    <figure data-fx-off className={`relative overflow-hidden bg-fi-deep ${ratio} ${className}`} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      {slides.map((s, k) => (
        <div key={k} aria-hidden={k !== i} className={`absolute inset-0 transition-opacity duration-700 ${k === i ? 'opacity-100' : 'opacity-0'}`}>
          {s.node || (s.video && k === i
            ? <video src={`/videos/${s.video}.mp4`} poster={imgSrc(s.image)} aria-label={s.alt || s.legende || ''} muted loop playsInline autoPlay preload="none" className="h-full w-full object-cover" />
            : <img src={imgSrc(s.image)} alt={s.alt || s.legende || ''} width={1600} height={1000} loading={k ? 'lazy' : 'eager'} decoding="async" className={`h-full w-full ${s.fit || fit}`} />)}
        </div>
      ))}
      {slides[i]?.legende && <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-4 pb-8 pt-10 text-sm font-medium text-white">{slides[i].legende}</figcaption>}
      {n > 1 && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label={t('a11y_photo_prec')} className="absolute left-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-fi-dark shadow hover:bg-white"><ChevronLeft size={20} aria-hidden /></button>
          <button type="button" onClick={() => go(1)} aria-label={t('a11y_photo_suiv')} className="absolute right-2 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-fi-dark shadow hover:bg-white"><ChevronRight size={20} aria-hidden /></button>
          <div className="absolute inset-x-0 bottom-2.5 flex justify-center gap-1.5">
            {slides.map((_, k) => <button key={k} type="button" onClick={() => setI(k)} aria-label={`Photo ${k + 1}`} aria-current={k === i} className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${k === i ? 'w-5 bg-white' : 'w-1.5 bg-white/55 hover:bg-white/80'}`} />)}
          </div>
        </>
      )}
    </figure>
  );
}

/** Une paire avant / après, côte à côte, avec ses étiquettes. */
export function AvantApres({ pair, avant, apres, alt = '' }) {
  return (
    <div className="grid h-full grid-cols-2 gap-1 bg-white">
      {pair.map((name, k) => (
        <div key={name} className="relative overflow-hidden">
          <img src={imgSrc(name)} alt={`${alt} — ${k ? apres : avant}`} width={800} height={700} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          <span className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-xs font-semibold ${k ? 'bg-fi-accent text-fi-deep' : 'bg-fi-deep/80 text-white'}`}>{k ? apres : avant}</span>
        </div>
      ))}
    </div>
  );
}

/** Diaporama de paires avant / après (une paire à la fois). */
export function AvantApresSlideshow({ pairs, avant, apres, alt, className = '', ratio = 'aspect-[16/7]' }) {
  return <Slideshow className={className} ratio={ratio} slides={pairs.map((pair) => ({ node: <AvantApres pair={pair} avant={avant} apres={apres} alt={alt} /> }))} />;
}

/** Vidéo YouTube chargée seulement au clic (aucun appel à YouTube avant, lecteur « nocookie »). */
export function VideoFacade({ id, titre, poster, label, note, lien, className = '' }) {
  const [on, setOn] = useState(false);
  return (
    <div className={className}>
      <div data-fx-off className="relative aspect-video overflow-hidden rounded-3xl bg-fi-deep">
        {on ? (
          <iframe title={titre} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="absolute inset-0 h-full w-full" />
        ) : (
          <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 h-full w-full text-left" aria-label={`${label} : ${titre}`}>
            <img src={imgSrc(poster)} alt={titre} width={1600} height={900} loading="lazy" decoding="async" className="h-full w-full object-cover" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <span className="absolute left-1/2 top-1/2 inline-flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-fi-accent text-fi-deep shadow-leaf transition-transform duration-300 group-hover:scale-110"><Play size={30} className="ml-1" aria-hidden /></span>
            <span className="absolute inset-x-5 bottom-4 text-white"><span className="block font-display text-lg font-semibold">{label}</span><span className="block text-sm text-white/75">{titre}</span></span>
          </button>
        )}
      </div>
      <p className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-fi-text/60">
        <span>{note}</span>
        <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold text-fi-primary hover:underline">{lien} <ArrowUpRight size={13} aria-hidden /></a>
      </p>
    </div>
  );
}
