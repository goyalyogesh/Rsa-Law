import { getPosts } from '@/lib/data';
import { TitleBand, PostCards } from '@/components/Blocks';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Blog | RSA Law', description: 'General information on criminal, real estate and immigration law from RSA Law.', alternates: { canonical: '/blog' } };

export default async function Blog() {
  const posts = await getPosts();
  return (
    <>
      <TitleBand title="Blog" intro="General information, not legal advice." />
      <section className="section"><div className="wrap">{posts.length ? <PostCards posts={posts} /> : <p>No articles yet.</p>}</div></section>
    </>
  );
}
