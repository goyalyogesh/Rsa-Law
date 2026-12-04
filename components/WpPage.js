import { notFound } from 'next/navigation';
import { getPage } from '@/lib/data';
import { TitleBand, BookBanner } from './Blocks';

export default async function WpPage({ slug, portrait, banner, children }) {
  const page = await getPage(slug);
  if (!page) notFound();
  return (
    <>
      <TitleBand title={page.title} />
      {children}
      <section className="section">
        <div className={portrait ? 'wrap profile' : 'wrap narrow'}>
          {portrait && <figure className="arch light"><img src="/sourabh-ahuja.jpg" alt="Sourabh Ahuja" width="1140" height="1200" /></figure>}
          <div className="prose" dangerouslySetInnerHTML={{ __html: page.html }} />
        </div>
      </section>
      {banner && <BookBanner />}
    </>
  );
}
