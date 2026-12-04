import { notFound } from 'next/navigation';
import { getPost, meta } from '@/lib/data';
import { TitleBand, BookBanner } from '@/components/Blocks';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return meta(await getPost(slug), `/blog/${slug}`, 'Article');
}

export default async function Article({ params }) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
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
    </>
  );
}
