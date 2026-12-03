export const SITE = 'https://billeterasdigitales.com';
export const DOMINIO = 'billeterasdigitales.com';
export const NOMBRE = 'Plano del Pago';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia | recomienda. ruta: slug de la página («home» para «/»).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '') || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia' | 'recomienda', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=billeterasdigitales.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/que-es-una-billetera-digital/', label: 'Qué es' },
  { href: '/como-funciona-un-pago-con-qr/', label: 'QR' },
  { href: '/pagos-nfc-explicados/', label: 'NFC' },
  { href: '/transferencias-inmediatas/', label: 'Transferencias' },
];

// Láminas: cada guía es una lámina del plano.
export const LAMINAS = [
  { n: '01', href: '/que-es-una-billetera-digital/', t: 'Qué es una billetera digital', d: 'Las piezas de una billetera, qué guarda y quién cuida tu dinero.' },
  { n: '02', href: '/transferencias-inmediatas/', t: 'Transferencias inmediatas', d: 'Cómo llega el dinero en segundos de una cuenta a otra, y qué revisar antes de enviar.' },
  { n: '03', href: '/como-funciona-un-pago-con-qr/', t: 'Pago con QR, con el plano interactivo', d: 'Dibuja tu pago: método, monto y comisión. Ves cada paso y cuánto llega al comercio.' },
  { n: '04', href: '/pagos-nfc-explicados/', t: 'Pagos NFC explicados', d: 'Acercar el celular a la terminal: qué viaja por el aire y por qué no viaja tu número de tarjeta.' },
  { n: '05', href: '/pagos-moviles-y-programas-de-lealtad/', t: 'Pagos móviles y lealtad', d: 'Dónde encaja la tarjeta de lealtad en el Wallet de tu cliente.' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  email: `hola@${DOMINIO}`,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
