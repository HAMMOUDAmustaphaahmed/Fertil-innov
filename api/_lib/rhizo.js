// Copie de chaque nouvelle demande vers Rhizo, l'application de gestion (Clients › Demandes).
// Envoi de serveur à serveur : la clé ne quitte jamais le serveur du site, rien ne passe par le navigateur.
// Facultatif : sans RHIZO_URL et RHIZO_KEY, rien n'est envoyé. Une panne de Rhizo ne bloque ni la demande ni les e-mails.

import { env } from './env.js';
import { TYPE_LABEL } from './leads.js';

export const rhizoEnabled = () => !!(env.rhizoUrl && (env.rhizoKey || env.rhizoKeyChat));

export async function sendLeadToRhizo(lead) {
  // Une source Rhizo par canal si deux clés sont données (formulaire / Petit Pois), sinon la même pour les deux.
  const key = (lead.source === 'chat' ? env.rhizoKeyChat : env.rhizoKey) || env.rhizoKey || env.rhizoKeyChat;
  if (!env.rhizoUrl || !key) return false;
  if (env.isProd && !env.rhizoUrl.startsWith('https://')) throw new Error('RHIZO_URL doit être en https en production');
  const d = lead.details || {};
  const body = {
    name: lead.client.nom,
    email: lead.client.email,
    phone: lead.client.telephone || '',
    company: lead.client.organisation || '',
    subject: `${TYPE_LABEL.fr[lead.type] || lead.type}${lead.service ? ` · ${lead.service}` : ''}`,
    message: [d.message, lead.resume && `Résumé de Petit Pois :\n${lead.resume}`].filter(Boolean).join('\n\n'),
    'Référence du site': lead.numero,
    Service: lead.service || '',
    'Surface (ha)': d.surface_ha ?? '',
    Localisation: d.localisation || '',
    Formation: d.formation || '',
    'Type de site': d.type_site || '',
    'Échéance': d.echeance || '',
    Langue: lead.lang,
  };
  const r = await fetch(`${env.rhizoUrl}/api/public/demandes/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Rhizo-Cle': key },
    body: JSON.stringify(Object.fromEntries(Object.entries(body).filter(([, v]) => v !== '' && v != null))),
    signal: AbortSignal.timeout(6000),
  });
  if (!r.ok) throw new Error(`Rhizo a répondu ${r.status}`);
  return true;
}
