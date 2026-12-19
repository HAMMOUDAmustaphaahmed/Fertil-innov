import { useLang } from '../i18n/LangProvider';
// Carte des sites d'intervention en France (OpenStreetMap + Leaflet, sans clé, chargée côté client uniquement).
// Un repère par département ; les sites hors métropole sont listés sous la carte.
import { useEffect, useRef } from 'react';
import { SITES } from '../data/realisations';

const FRANCE = [[42.3, -4.9], [51.1, 8.3]];

export default function MapFrance({ className = '' }) {
  const { t } = useLang();
  const ref = useRef(null);
  useEffect(() => {
    let map;
    let cancelled = false;
    (async () => {
      const L = (await import('leaflet')).default;
      await import('leaflet/dist/leaflet.css');
      if (cancelled || !ref.current) return;
      const icon = L.divIcon({ className: '', html: '<span style="display:block;width:16px;height:16px;border-radius:50%;background:#2e7d32;border:3px solid #fff;box-shadow:0 3px 10px rgba(15,46,19,.45)"></span>', iconSize: [16, 16], iconAnchor: [8, 8] });
      map = L.map(ref.current, { scrollWheelZoom: false, attributionControl: true, zoomSnap: 0.25 });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 12, minZoom: 4 }).addTo(map);
      SITES.forEach(([nom, lat, lng]) => L.marker([lat, lng], { icon, title: nom }).addTo(map).bindTooltip(nom, { direction: 'top', offset: [0, -8] }));
      map.fitBounds(FRANCE, { padding: [10, 10] });
    })();
    return () => { cancelled = true; map?.remove(); };
  }, []);
  return <div ref={ref} data-fx-off className={`h-[26rem] md:h-[34rem] w-full rounded-3xl overflow-hidden border border-fi-light bg-fi-mint ${className}`} role="region" aria-label={t('a11y_carte')} />;
}
