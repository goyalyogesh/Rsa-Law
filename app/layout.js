import '@fontsource-variable/cormorant-garamond';
import '@fontsource-variable/source-sans-3';
import './globals.css';
import Link from 'next/link';
import Header from '@/components/Header';
import { SITE, PHONE, TEL, EMAIL } from '@/lib/data';

export const metadata = {
  metadataBase: new URL(SITE),
  title: 'RSA Law | Sourabh Ahuja, Barristers, Solicitors & Notary Public, Ontario',
  description: 'Criminal defence, real estate and immigration lawyer and Notary Public in Ontario. Request an appointment with RSA Law.',
  icons: { icon: '/logo-mark.svg' },
};

export default function Layout({ children }) {
  const ld = { '@context': 'https://schema.org', '@type': 'LegalService', name: 'RSA Law', url: SITE, telephone: '+1-437-733-1677', email: EMAIL, areaServed: 'Ontario, Canada', knowsAbout: ['Criminal law', 'Real estate law', 'Immigration law', 'Notary services'] };
  return (
    <html lang="en-CA">
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer className="footer">
          <div className="wrap grid three">
            <div><p className="brand">RSA Law</p><p>Sourabh Ahuja<br />Barristers, Solicitors &amp; Notary Public<br />Ontario</p></div>
            <div><p className="head">Contact</p><p><a href={TEL}>{PHONE}</a><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p></div>
            <div><p className="head">Pages</p><p><Link href="/services#criminal">Criminal law</Link><br /><Link href="/services#real-estate">Real estate law</Link><br /><Link href="/services#immigration">Immigration law</Link><br /><Link href="/services#notary">Notary services</Link><br /><Link href="/criminal-court-zoom-links">Criminal court Zoom links</Link><br /><Link href="/privacy-policy">Privacy Policy</Link><br /><Link href="/terms">Terms and Disclaimer</Link><br /><Link href="/contact">Contact</Link></p></div>
          </div>
          <div className="wrap legal">© {new Date().getFullYear()} RSA Law. Information on this website is general and is not legal advice.</div>
        </footer>
        <div className="mobile-bar"><a href={TEL}>Call</a><Link href="/book">Book</Link></div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
