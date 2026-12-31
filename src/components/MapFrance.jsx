import { useLang } from '../i18n/LangProvider';
// Carte des sites d'intervention en France (OpenStreetMap + Leaflet, sans clé, chargée côté client uniquement).
// Un repère par département ; les sites hors métropole (Martinique) ont leur propre encart, en bas à gauche.
import { useEffect, useRef } from 'react';
import { SITES, SITES_OUTREMER } from '../data/realisations';

const FRANCE = [[42.3, -4.9], [51.1, 8.3]];
const TUILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

export default function MapFrance({ className = '' }) {
  const { t } = useLang();
  const ref = useRef(null);
  const encarts = useRef([]);
  useEffect(() => {
    const maps = [];
    let cancelled = false;
    (async () => {
      const L = (await import('leaflet')).default;
      await import('leaflet/dist/leaflet.css');
      if (cancelled || !ref.current) return;
      const icon = L.divIcon({ className: '', html: '<span style="display:block;width:16px;height:16px;border-radius:50%;background:#2e7d32;border:3px solid #fff;box-shadow:0 3px 10px rgba(15,46,19,.45)"></span>', iconSize: [16, 16], iconAnchor: [8, 8] });
      const map = L.map(ref.current, { scrollWheelZoom: false, attributionControl: true, zoomSnap: 0.25 });
      maps.push(map);
      L.tileLayer(TUILES, { attribution: ATTRIBUTION, maxZoom: 12, minZoom: 4 }).addTo(map);
      SITES.forEach(([nom, lat, lng]) => L.marker([lat, lng], { icon, title: nom }).addTo(map).bindTooltip(nom, { direction: 'top', offset: [0, -8] }));
      map.fitBounds(FRANCE, { padding: [10, 10] });
      // Encarts : carte fixe (ni zoom ni déplacement), centrée sur le site
      SITES_OUTREMER.forEach(([nom, lat, lng], k) => {
        const el = encarts.current[k];
        if (!el) return;
        const m = L.map(el, { zoomControl: false, attributionControl: false, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, touchZoom: false, boxZoom: false, keyboard: false }).setView([lat, lng], 8);
        maps.push(m);
        L.tileLayer(TUILES, { maxZoom: 12 }).addTo(m);
        L.marker([lat, lng], { icon, title: nom, interactive: false }).addTo(m);
      });
    })();
    return () => { cancelled = true; maps.forEach((m) => m.remove()); };
  }, []);
  return (
    <div data-fx-off className={`relative h-[26rem] md:h-[34rem] w-full rounded-3xl overflow-hidden border border-fi-light bg-fi-mint ${className}`}>
      <div ref={ref} className="h-full w-full" role="region" aria-label={t('a11y_carte')} />
      <div className="pointer-events-none absolute bottom-3 left-3 z-[500] flex gap-2">
        {SITES_OUTREMER.map(([nom], k) => (
          <figure key={nom} className="overflow-hidden rounded-2xl border-2 border-white bg-white shadow-lg">
            <div ref={(el) => { encarts.current[k] = el; }} className="h-24 w-24 md:h-32 md:w-32 bg-fi-mint" role="img" aria-label={nom} />
            <figcaption className="px-2 py-1 text-center text-xs font-semibold text-fi-dark">{nom}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
