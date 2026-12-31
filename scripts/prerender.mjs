// Pré-rendu statique de toutes les pages × langues après `vite build` :
//   dist/index.html, dist/services/index.html, dist/en/index.html, dist/es/services/index.html…
// + sitemap.xml. La configuration du site est lue dans Supabase si les variables sont
// présentes (build Vercel), sinon les défauts du code sont utilisés.
// Un échec sur une page n'interrompt pas le build : la page reste servie en SPA.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { loadEnv } from 'vite';

Object.assign(process.env, Object.fromEntries(Object.entries(loadEnv('production', process.cwd(), '')).filter(([k]) => process.env[k] === undefined)));

const DIST = path.resolve('dist');
const template = readFileSync(path.join(DIST, 'index.html'), 'utf8');
const ssr = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);

const LANGS = ['fr', 'en', 'es'];
const PATHS = ['/', '/qui-sommes-nous', '/services', '/expertise', '/realisations', '/formations', '/chiffres', '/blog', '/equipe', '/faq', '/contact', '/mentions-legales'];
const localePath = (p, l) => (l === 'fr' ? p : p === '/' ? `/${l}` : `/${l}${p}`);

let site = null;
try {
  if (process.env.SUPABASE_URL) {
    const { getSettings, publicSettings } = await import(pathToFileURL(path.resolve('api/_lib/settings.js')).href);
    site = publicSettings(await getSettings({ fresh: true }));
    console.log(`[prerender] configuration du site chargée (v${site.version})`);
  }
} catch (e) { console.warn('[prerender] configuration Supabase indisponible, défauts utilisés :', e.message); }

// Domaine officiel (canonical, sitemap, hreflang) — indépendant de l'URL Vercel de déploiement.
const siteUrl = (site?.entreprise?.siteUrl || 'https://www.fertilinnov-environnement.com').replace(/\/$/, '');
// Une page par service visible (/services/diagnostics…), en plus des pages fixes.
{
  const { SERVICES } = await import(pathToFileURL(path.resolve('src/data/site.js')).href);
  const at = PATHS.indexOf('/services') + 1;
  PATHS.splice(at, 0, ...(site?.listes?.services || SERVICES).filter((s) => s.visible !== false && /^[a-z0-9-]+$/.test(s.id)).map((s) => `/services/${s.id}`));
}
globalThis.window = undefined; // sécurité : aucun accès window côté serveur

// Content-Security-Policy par page : seuls les scripts du site s'exécutent (fichiers de /assets + scripts en ligne
// de cette page, autorisés par leur empreinte SHA-256). Un script injecté (texte malveillant dans la configuration,
// extension, faille future) est refusé par le navigateur. frame-ancestors (anti-iframe) est dans vercel.json :
// cette directive n'est pas lue dans une balise <meta>.
function cspMeta(page) {
  const hashes = [];
  for (const [, attrs, body] of page.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=/.test(attrs) || /application\/ld\+json/.test(attrs) || !body) continue; // fichiers externes / données JSON-LD
    // Le navigateur normalise les fins de ligne (\r\n → \n) avant de calculer l'empreinte : on fait de même.
    hashes.push(`'sha256-${createHash('sha256').update(body.replace(/\r\n?/g, '\n')).digest('base64')}'`);
  }
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${hashes.join(' ')}`,
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com", // styles en ligne : mise en page pré-rendue, animations
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data: blob: https:", // photos envoyées via le Chef (Supabase), tuiles de la carte
    "connect-src 'self'",
    "frame-src https://www.youtube-nocookie.com", // vidéo de la page Réalisations, chargée au clic
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "manifest-src 'self'",
  ].join('; ');
  return `<meta http-equiv="Content-Security-Policy" content="${policy}" />\n`;
}

let ok = 0; let ko = 0;
const hashes = {}; // empreinte du contenu de chaque page (texte + balises), pour dater le sitemap
const urls = [];
for (const l of LANGS) for (const p of PATHS) {
  const url = localePath(p, l);
  urls.push(url);
  try {
    const { html, head, htmlAttrs } = await ssr.render(url, site);
    // '\\u003c' : « < » échappé en JSON, un texte du site contenant </script> ne peut plus fermer la balise.
    const injected = `<script>window.__SITE__=${JSON.stringify(site || null).replace(/</g, '\\u003c')};window.__SITE_URL__=${JSON.stringify(siteUrl)};</script>`;
    let page = template
      .replace('<html lang="fr">', `<html ${htmlAttrs || 'lang="fr"'}>`)
      .replace(/<title>[^<]*<\/title>/, '')
      .replace('<!--app-head-->', `<!--csp-->${head}\n${injected}`)
      .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-prerendered="1">${html}</div>`);
    page = page.replace('<!--csp-->', cspMeta(page));
    const out = path.join(DIST, url === '/' ? '' : url.slice(1), 'index.html');
    mkdirSync(path.dirname(out), { recursive: true });
    writeFileSync(out, page);
    hashes[url] = createHash('sha256').update(head.replace(/<script[\s\S]*?<\/script>/g, '') + html).digest('hex').slice(0, 16);
    ok++;
  } catch (e) { ko++; console.error('[prerender] échec', url, e?.message || e); }
}

// Sitemap avec alternates hreflang
const today = new Date().toISOString().slice(0, 10);
// Date de modification réelle de chaque page : scripts/sitemap-dates.json garde l'empreinte et la date du dernier
// changement de contenu. Une page inchangée conserve sa date (une date identique partout, refaite à chaque build,
// est ignorée par Google). Fichier à committer : le build Vercel ne peut pas le réécrire dans le dépôt.
const DATES_FILE = path.resolve('scripts/sitemap-dates.json');
let dates = {};
try { dates = JSON.parse(readFileSync(DATES_FILE, 'utf8')); } catch { /* premier build */ }
for (const [u, h] of Object.entries(hashes)) if (dates[u]?.hash !== h) dates[u] = { hash: h, date: today };
for (const u of Object.keys(dates)) if (!urls.includes(u)) delete dates[u];
try { writeFileSync(DATES_FILE, `${JSON.stringify(Object.fromEntries(Object.entries(dates).sort(([x], [y]) => x.localeCompare(y))), null, 2)}\n`); } catch { /* disque en lecture seule */ }
const lastmod = (u) => dates[u]?.date || today;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${PATHS.map((p) => LANGS.map((l) => `  <url>
    <loc>${siteUrl}${localePath(p, l)}</loc>
    <lastmod>${lastmod(localePath(p, l))}</lastmod>
    <changefreq>${p === '/' || p === '/blog' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${p === '/' ? '1.0' : p.startsWith('/services') || p === '/contact' ? '0.9' : '0.7'}</priority>
${LANGS.map((x) => `    <xhtml:link rel="alternate" hreflang="${x}" href="${siteUrl}${localePath(p, x)}"/>`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}${localePath(p, 'fr')}"/>
  </url>`).join('\n')).join('\n')}
</urlset>
`;
writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);
// llms.txt : résumé du site pour les assistants IA, écrit à partir des mêmes données que les pages (toujours à jour).
try {
  const D = await import(pathToFileURL(path.resolve('src/data/site.js')).href);
  const R = await import(pathToFileURL(path.resolve('src/data/realisations.js')).href);
  const { CONTENT } = await import(pathToFileURL(path.resolve('src/data/content.js')).href);
  const { ENTREPRISE } = await import(pathToFileURL(path.resolve('src/data/infos.js')).href);
  const F = (v) => String((v && typeof v === 'object' ? v.fr : v) || '').replace(/\s+/g, ' ').trim();
  const tx = (k) => F(site?.textes?.[k]) || F(CONTENT[k]?.defaut);
  const liste = (k, def) => (site?.listes?.[k] || def).filter((x) => x.visible !== false);
  const e = { ...ENTREPRISE, ...(site?.entreprise || {}) };
  const nom = site?.nom || ENTREPRISE.nom;
  const lien = (titre, p) => `[${titre}](${siteUrl}${p})`;
  const partenaires = liste('partenaires', D.PARTENAIRES);
  // `groupe` peut manquer dans une configuration enregistrée avant son ajout : on le retrouve dans les défauts du code.
  const groupeDe = (x) => x.groupe || D.PARTENAIRES.find((d) => d.id === x.id || d.nom === x.nom)?.groupe || 'partenaire';
  const noms = (g) => partenaires.filter((x) => groupeDe(x) === g).map((x) => x.nom).filter(Boolean).join(', ');
  const llms = [
    `# ${nom}`, '',
    `> ${tx('seo_accueil')} ${tx('seo_qui')} Site en français (/), anglais (/en) et espagnol (/es).`, '',
    '## Services',
    ...liste('services', D.SERVICES).map((x) => `- ${lien(F(x.titre), `/services/${x.id}`)} : ${F(x.resume)}`), '',
    '## Expertise',
    ...liste('activites', D.ACTIVITES).map((x) => `- ${lien(F(x.titre), `/expertise#${x.id}`)} : ${F(x.texte) || F(x.sousTitre)}`), '',
    '## Réalisations',
    ...R.FAMILLES.flatMap((f) => f.projets.map((x) => `- ${lien(F(x.titre), `/realisations#${f.id}`)} : ${F(x.texte)} ${F(x.mission)}`.trim())),
    `- ${lien(F(R.RECHERCHE.titre), `/realisations#${R.RECHERCHE.id}`)} : ${R.RECHERCHE.projets.map((x) => `${x.nom} (${x.financement})`).join(', ')}.`, '',
    '## Formations',
    ...liste('formations', D.FORMATIONS).map((x) => `- ${lien(F(x.titre), '/formations')}${x.duree ? ` (${x.duree} j)` : ''} : ${F(x.texte)}`), '',
    '## Questions fréquentes',
    ...liste('faq', D.FAQ).flatMap((x) => [`### ${F(x.question)}`, F(x.reponse), '']),
    '## Pages',
    `- ${lien('Accueil', '/')}`,
    ...[['qui', '/qui-sommes-nous', 'seo_qui'], ['services', '/services', 'seo_services'], ['expertise', '/expertise', 'seo_activites'], ['realisations', '/realisations', 'seo_realisations'],
      ['formations', '/formations', 'seo_formations'], ['chiffres', '/chiffres', 'seo_chiffres'], ['blog', '/blog', 'seo_blog'], ['equipe', '/equipe', 'seo_equipe'], ['faq', '/faq', 'seo_faq'], ['contact', '/contact', 'seo_contact']]
      .map(([k, p, d]) => `- ${lien(tx(`seo_titre_${k}`), p)} : ${tx(d)}`), '',
    '## Équipe',
    ...liste('equipe', D.EQUIPE).map((x) => `- ${x.nom}, ${F(x.role)} : ${F(x.texte)}`), '',
    '## Partenaires et clients',
    ...(noms('partenaire') ? [`- Partenaires scientifiques et institutionnels : ${noms('partenaire')}.`] : []),
    ...(noms('client') ? [`- Ils nous font confiance : ${noms('client')}.`] : []), '',
    '## Contact',
    `- Siège : ${e.adresse}, ${e.codePostal} ${e.ville}, France${e.labo ? ` · ${e.labo.nom} : ${e.labo.adresse}, ${e.labo.codePostal} ${e.labo.ville}` : ''}`,
    `- Téléphone : ${e.telephone}${e.mobile ? ` · Mobile : ${e.mobile}` : ''} · Email : ${e.email}`,
    `- LinkedIn : ${e.linkedin}`,
    `- Demande de devis : ${siteUrl}/contact`, '',
  ].join('\n');
  writeFileSync(path.join(DIST, 'llms.txt'), llms);
} catch (err) { console.warn('[prerender] llms.txt non généré :', err?.message || err); }
// robots.txt : on injecte l'URL réelle du sitemap
const robots = path.join(DIST, 'robots.txt');
if (existsSync(robots)) writeFileSync(robots, readFileSync(robots, 'utf8').replace(/Sitemap: .*/g, `Sitemap: ${siteUrl}/sitemap.xml`));
console.log(`[prerender] ${ok} pages générées${ko ? `, ${ko} en échec (servies en SPA)` : ''} · sitemap.xml (${urls.length} URL)`);
process.exit(0);
