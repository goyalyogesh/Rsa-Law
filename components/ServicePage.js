import Link from 'next/link';
import { TitleBand, BookBanner } from '@/components/Blocks';
import Icon from '@/components/Icon';
import { SITE, PHONE, TEL, WHATSAPP } from '@/lib/data';

export default function ServicePage({ area, matter }) {
  const page = matter || area;
  const path = `/services/${area.slug}${matter ? `/${matter.slug}` : ''}`;
  const crumbs = [['/services', 'Services'], [`/services/${area.slug}`, area.name], ...(matter ? [[path, matter.name]] : [])];
  const ld = [
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: page.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([href, name], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + href })) },
  ];
  return (
    <>
      <TitleBand title={page.h1} intro={matter ? undefined : area.intro} />
      <section className="section">
        <div className="wrap narrow prose">
          <nav className="crumbs" aria-label="Breadcrumb">{crumbs.map(([href, name]) => <Link key={href} href={href} aria-current={href === path ? 'page' : undefined}>{name}</Link>)}</nav>
          {page.body.map((p) => <p key={p}>{p}</p>)}
          <div className="actions">
            <Link href="/book" className="btn btn-gold">Book an appointment</Link>
            <a href={TEL} className="btn btn-dark">Call {PHONE}</a>
            <a href={WHATSAPP} className="btn btn-dark" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          </div>
          {!matter && area.matters.length > 0 && (
            <>
              <h2>Common matters</h2>
              <ul className="grid three">
                {area.matters.map((m) => (
                  <li key={m.slug} className="card tile reveal"><Icon name={area.icon} /><Link href={`/services/${area.slug}/${m.slug}`}>{m.name}</Link></li>
                ))}
              </ul>
            </>
          )}
          <h2>Common questions</h2>
          {page.faqs.map(([q, a]) => <details key={q} className="faq"><summary>{q}</summary><p>{a}</p></details>)}
          <p className="small">General information only, not legal advice. Every matter is different.</p>
        </div>
      </section>
      <BookBanner />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
