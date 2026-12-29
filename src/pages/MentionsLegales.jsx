// Mentions légales. Les informations que le code ne connaît pas (forme juridique, SIRET, hébergeur) sont
// marquées « à compléter » : les renseigner dans A_COMPLETER ci-dessous avant la mise en ligne officielle.
import SEO from '../components/SEO';
import { useLang } from '../i18n/LangProvider';
import { useSite } from '../site/SiteProvider';

const SIRET = '819 032 145 00024 · RCS Montpellier B 819 032 145';
// Hébergeur définitif pas encore choisi : à renseigner avant la mise en ligne officielle.
const A_COMPLETER = { hebergeur: '' };

const TXT = {
  fr: {
    formeTxt: 'Société par Actions Simplifiée Unipersonnelle (SASU), capital de 30 000 €', labo: 'Laboratoire', liens: 'Liens vers d’autres sites',
    liensTxt: 'Ce site contient des liens vers des sites extérieurs (partenaires, publications, réseaux sociaux). Fertil’Innov Environnement n’est pas responsable de leur contenu ni de leurs pratiques en matière de données personnelles.',
    editeur: 'Éditeur du site', forme: 'Forme juridique et capital', siret: 'SIRET / RCS', siege: 'Siège social', tel: 'Téléphone', email: 'Email',
    direction: 'Directrice de la publication', hebergement: 'Hébergement', vide: 'à compléter',
    pi: 'Propriété intellectuelle', piTxt: 'Les textes, photographies, illustrations et le logo de ce site sont la propriété de {nom} ou de ses partenaires. Toute reproduction, même partielle, est soumise à autorisation préalable.',
    donnees: 'Données personnelles', donneesTxt: [
      'Les informations saisies dans le formulaire de contact (nom, email, téléphone, message) servent uniquement à répondre à votre demande. Elles ne sont ni vendues ni cédées à des tiers.',
      'L’assistant « Petit Pois » traite les messages que vous lui écrivez pour vous répondre et, si vous le demandez, transmettre votre demande à l’équipe.',
      'La mesure d’audience du site fonctionne sans cookie et ne permet pas de vous identifier.',
      'Vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à {email}.',
    ],
    photos: 'Crédits photographiques', photosTxt: 'Photographies de terrain et de laboratoire : © {nom}.',
  },
  en: {
    formeTxt: 'French single-shareholder simplified joint-stock company (SASU), share capital €30,000', labo: 'Laboratory', liens: 'Links to other websites',
    liensTxt: 'This site contains links to external websites (partners, publications, social networks). Fertil’Innov Environnement is not responsible for their content or for their personal data practices.',
    editeur: 'Website publisher', forme: 'Legal form and share capital', siret: 'Company registration (SIRET / RCS)', siege: 'Registered office', tel: 'Phone', email: 'Email',
    direction: 'Publication director', hebergement: 'Hosting', vide: 'to be completed',
    pi: 'Intellectual property', piTxt: 'The texts, photographs, illustrations and logo on this site are the property of {nom} or its partners. Any reproduction, even partial, requires prior permission.',
    donnees: 'Personal data', donneesTxt: [
      'The information entered in the contact form (name, email, phone, message) is used only to answer your request. It is neither sold nor passed on to third parties.',
      'The “Petit Pois” assistant processes the messages you write in order to answer you and, if you ask, to pass your request on to the team.',
      'Audience measurement on this site works without cookies and cannot identify you.',
      'You can ask to access, correct or delete your data by writing to {email}.',
    ],
    photos: 'Photo credits', photosTxt: 'Field and laboratory photographs: © {nom}.',
  },
  es: {
    formeTxt: 'Sociedad por acciones simplificada unipersonal francesa (SASU), capital de 30 000 €', labo: 'Laboratorio', liens: 'Enlaces a otros sitios',
    liensTxt: 'Este sitio contiene enlaces a sitios externos (socios, publicaciones, redes sociales). Fertil’Innov Environnement no se responsabiliza de su contenido ni de sus prácticas en materia de datos personales.',
    editeur: 'Editor del sitio', forme: 'Forma jurídica y capital', siret: 'Registro mercantil (SIRET / RCS)', siege: 'Sede social', tel: 'Teléfono', email: 'Correo electrónico',
    direction: 'Directora de la publicación', hebergement: 'Alojamiento', vide: 'por completar',
    pi: 'Propiedad intelectual', piTxt: 'Los textos, fotografías, ilustraciones y el logotipo de este sitio son propiedad de {nom} o de sus socios. Toda reproducción, incluso parcial, requiere autorización previa.',
    donnees: 'Datos personales', donneesTxt: [
      'La información introducida en el formulario de contacto (nombre, correo, teléfono, mensaje) se utiliza únicamente para responder a su solicitud. No se vende ni se cede a terceros.',
      'El asistente «Petit Pois» trata los mensajes que usted le escribe para responderle y, si lo solicita, transmitir su solicitud al equipo.',
      'La medición de audiencia del sitio funciona sin cookies y no permite identificarle.',
      'Puede solicitar el acceso, la rectificación o la supresión de sus datos escribiendo a {email}.',
    ],
    photos: 'Créditos fotográficos', photosTxt: 'Fotografías de campo y de laboratorio: © {nom}.',
  },
};

export default function MentionsLegales() {
  const { t, lang } = useLang();
  const { nom, entreprise: e, listes } = useSite();
  const x = TXT[lang] || TXT.fr;
  const fill = (s) => s.replace('{nom}', nom).replace('{email}', e.email);
  const direction = (listes.equipe || [])[0]?.nom || '';
  const row = (label, value) => (
    <div className="grid gap-1 border-b border-fi-light py-3 sm:grid-cols-3">
      <dt className="text-sm font-semibold text-fi-dark">{label}</dt>
      <dd className="sm:col-span-2 text-fi-text/85">{value || <em className="text-fi-text/50">{x.vide}</em>}</dd>
    </div>
  );
  return (
    <>
      <SEO title={t('nav_mentions')} description={t('seo_mentions')} path="/mentions-legales" breadcrumb={[{ name: t('nav_accueil'), path: '/' }, { name: t('nav_mentions'), path: '/mentions-legales' }]} />
      <section className="wrap max-w-3xl pb-20 pt-[calc(var(--header-h)+4rem)]">
        <h1 className="text-display-lg">{t('nav_mentions')}</h1>

        <h2 className="mt-12 text-display-sm">{x.editeur}</h2>
        <dl className="mt-4">
          {row(nom, `${e.adresse}, ${e.codePostal} ${e.ville}, ${e.pays}`)}
          {e.labo && row(x.labo, `${e.labo.adresse}, ${e.labo.codePostal} ${e.labo.ville}, ${e.pays}`)}
          {row(x.forme, x.formeTxt)}
          {row(x.siret, SIRET)}
          {row(x.tel, <a href={`tel:${e.telephone.replace(/\s/g, '')}`} className="hover:text-fi-primary">{e.telephone}</a>)}
          {row(x.email, <a href={`mailto:${e.email}`} className="hover:text-fi-primary [overflow-wrap:anywhere]">{e.email.split('@')[0]}@<wbr />{e.email.split('@')[1]}</a>)}
          {row(x.direction, direction)}
        </dl>

        <h2 className="mt-12 text-display-sm">{x.hebergement}</h2>
        <dl className="mt-4">{row(x.hebergement, A_COMPLETER.hebergeur)}</dl>

        <h2 className="mt-12 text-display-sm">{x.pi}</h2>
        <p className="mt-4 text-justify leading-relaxed text-fi-text/80">{fill(x.piTxt)}</p>

        <h2 className="mt-12 text-display-sm">{x.liens}</h2>
        <p className="mt-4 text-justify leading-relaxed text-fi-text/80">{x.liensTxt}</p>

        <h2 className="mt-12 text-display-sm">{x.donnees}</h2>
        <ul className="mt-4 space-y-3 text-justify leading-relaxed text-fi-text/80">{x.donneesTxt.map((s, i) => <li key={i}>{fill(s)}</li>)}</ul>

        <h2 className="mt-12 text-display-sm">{x.photos}</h2>
        <p className="mt-4 leading-relaxed text-fi-text/80">{fill(x.photosTxt)}</p>
      </section>
    </>
  );
}
