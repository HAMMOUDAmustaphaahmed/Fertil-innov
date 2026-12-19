// Position de défilement à chaque changement de page :
//  - nouvelle page (lien, menu) : retour en haut, ou défilement vers l'ancre #... si l'adresse en a une ;
//  - bouton « précédent / suivant » du navigateur : on retrouve l'endroit exact où l'on était sur cette page.
// La restauration automatique du navigateur est coupée : elle s'appliquait avant que la page (chargée à la
// demande, après le fondu de sortie) ait retrouvé sa hauteur, et l'on arrivait en bas de l'accueil.
import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { getLenis } from './useSmoothScroll';
import { ScrollTrigger } from '../lib/gsap';

const saved = new Map(); // clé de l'entrée d'historique → position verticale
const EXIT_MS = 380; // fondu de sortie de l'ancienne page (voir AnimatePresence dans App)

const jump = (y) => {
  const l = getLenis();
  // resize() d'abord : Lenis garde en mémoire la hauteur de la page précédente et bornerait le saut à cette
  // ancienne limite (au retour arrière, on arrivait à la hauteur de la page quittée, pas à l'endroit mémorisé).
  if (l) { l.resize(); l.scrollTo(y, { immediate: true, force: true }); } else window.scrollTo(0, y);
};

/** Défile en douceur vers un élément de la page courante (liens d'ancre du menu). */
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return false;
  const y = el.getBoundingClientRect().top + window.scrollY - 90;
  const l = getLenis();
  if (l) l.scrollTo(y, { duration: 1 }); else window.scrollTo({ top: y, behavior: 'smooth' });
  return true;
}

export function useScrollToTop() {
  const { pathname, hash, key, state } = useLocation();
  const type = useNavigationType();

  useEffect(() => { if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'; }, []);

  // Mémorise la position de la page affichée, sous la clé de son entrée d'historique
  useEffect(() => {
    let live = false;
    const arm = setTimeout(() => { live = true; }, EXIT_MS + 400); // pas pendant la transition d'arrivée
    const onScroll = () => { if (live) saved.set(key, window.scrollY); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearTimeout(arm); window.removeEventListener('scroll', onScroll); };
  }, [key]);

  useEffect(() => {
    let timer = 0; let tries = 0;
    const back = type === 'POP' && saved.has(key) ? saved.get(key) : null;
    if (back != null) {
      // Retour arrière : on attend que la page soit revenue et assez haute, puis on se replace
      const restore = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (max >= back - 2 || tries++ > 40) { jump(Math.min(back, Math.max(0, max))); ScrollTrigger.update(); saved.set(key, window.scrollY); return; }
        timer = setTimeout(restore, 50);
      };
      timer = setTimeout(restore, EXIT_MS);
      return () => clearTimeout(timer);
    }
    if (hash) {
      // getElementById et non querySelector : la fin de l'adresse n'est pas toujours un sélecteur valide
      // (« #acces=… » du lien de création d'identifiants faisait planter toute la page).
      const id = decodeURIComponent(hash.slice(1));
      const here = document.getElementById(id);
      if (!here) jump(0); // l'ancre est sur la page qui arrive : on part du haut
      const seek = () => {
        if (scrollToId(id)) return;
        if (tries++ < 40) timer = setTimeout(seek, 60);
      };
      timer = setTimeout(seek, here ? 60 : EXIT_MS);
      return () => clearTimeout(timer);
    }
    if (state?.keepScroll) return undefined; // onglets d'une même page (services) : on reste où l'on est
    jump(0);
    return undefined;
  }, [pathname, hash, key, type]);
}
