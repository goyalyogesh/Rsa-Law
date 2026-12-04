import { notFound } from 'next/navigation';
import { getPost, meta, SITE } from '@/lib/data';
import { TitleBand, BookBanner } from '@/components/Blocks';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return meta(await getPost(slug), `/blog/${slug}`, 'Article');
}

export default async function Article({ params }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const firm = { '@type': 'Organization', name: 'RSA LAW', url: SITE };
  const ld = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt,
    datePublished: post.date, dateModified: post.modified, image: post.image?.src || `${SITE}/og.jpg`,
    mainEntityOfPage: `${SITE}/blog/${post.slug}`, author: firm, publisher: firm,
  };
  return (
    <>
      <TitleBand title={post.title} intro={new Date(post.date).toLocaleDateString('en-CA', { dateStyle: 'long' })} />
      <article className="section">
        <div className="wrap narrow prose">
          {post.image && <img src={post.image.src} alt={post.image.alt} />}
          <div dangerouslySetInnerHTML={{ __html: post.html }} />
        </div>
      </article>
      <BookBanner />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
    </>
  );
}
