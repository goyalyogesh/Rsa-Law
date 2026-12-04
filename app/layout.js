import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/source-sans-3';
import './globals.css';
import Link from 'next/link';
import Header from '@/components/Header';
import Icon from '@/components/Icon';
import Analytics from '@/components/Analytics';
import { SITE, PHONE, TEL, EMAIL, ADDRESS, MAP_URL, WHATSAPP } from '@/lib/data';

export const metadata = {
  metadataBase: new URL(SITE),
  title: 'Criminal, Real Estate & Immigration Lawyer in Brampton | RSA LAW',
  description: 'Brampton lawyer and Notary Public Sourabh Ahuja: criminal defence, real estate and immigration law. Call RSA LAW at 437-733-1677.',
  openGraph: { type: 'website', siteName: 'RSA LAW', locale: 'en_CA', images: [{ url: '/og.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/logo-mark.svg' },
};

export default function Layout({ children }) {
  const ld = {
    '@context': 'https://schema.org', '@type': ['LegalService', 'Notary'], '@id': `${SITE}/#firm`,
    name: 'RSA LAW', url: SITE, telephone: '+1-437-733-1677', email: EMAIL,
    image: `${SITE}/og.jpg`, logo: `${SITE}/logo-mark.svg`,
    address: { '@type': 'PostalAddress', streetAddress: ADDRESS.street, addressLocality: ADDRESS.city, addressRegion: ADDRESS.region, postalCode: ADDRESS.postal, addressCountry: 'CA' },
    hasMap: MAP_URL,
    areaServed: ['Brampton', 'Mississauga', 'Caledon', 'Peel Region', 'Ontario'].map((name) => ({ '@type': 'AdministrativeArea', name })),
    employee: { '@type': 'Person', name: 'Sourabh Ahuja', jobTitle: 'Lawyer and Notary Public', image: `${SITE}/sourabh-ahuja.webp` },
    knowsAbout: ['Criminal law', 'Real estate law', 'Immigration law', 'Notary services'],
  };
  return (
    <html lang="en-CA">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="footer">
          <div className="wrap grid three">
            <div><p className="brand">RSA LAW</p><p>Sourabh Ahuja<br />Barristers, Solicitors &amp; Notary Public<br />Brampton, Ontario</p></div>
            <div><p className="head">Contact</p><p><a href={TEL}>{PHONE}</a><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a><br /><a href={MAP_URL} target="_blank" rel="noopener noreferrer">{ADDRESS.street}<br />{ADDRESS.city}, {ADDRESS.region} {ADDRESS.postal}</a></p></div>
            <div><p className="head">Pages</p><p><Link href="/services/criminal-law">Criminal law</Link><br /><Link href="/services/real-estate-law">Real estate law</Link><br /><Link href="/services/immigration-law">Immigration law</Link><br /><Link href="/services/notary-services">Notary services</Link><br /><Link href="/criminal-court-zoom-links">Criminal court Zoom links</Link><br /><Link href="/privacy-policy">Privacy Policy</Link><br /><Link href="/terms">Terms and Disclaimer</Link><br /><Link href="/contact">Contact</Link></p></div>
          </div>
          <div className="wrap legal">© {new Date().getFullYear()} RSA LAW. Information on this website is general and is not legal advice.<br />Website built and maintained by <a href="https://tracheainc.com" target="_blank" rel="noopener nofollow">Trachea Inc.</a></div>
        </footer>
        <div className="float">
          <a href={WHATSAPP} className="float-wa" target="_blank" rel="noopener noreferrer"><Icon name="chat" /><span>WhatsApp</span></a>
          <a href={TEL} className="float-call"><Icon name="phone" /><span>Call {PHONE}</span></a>
        </div>
        <div className="mobile-bar"><a href={TEL}>Call</a><a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp</a><Link href="/book">Book</Link></div>
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
