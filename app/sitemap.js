import { getPosts, SITE } from '@/lib/data';
export const dynamic = 'force-dynamic';
export default async function sitemap() {
  const paths = ['', '/about', '/services', '/blog', '/criminal-court-zoom-links', '/book', '/contact', '/privacy-policy', '/terms'];
  const posts = await getPosts(100);
  return [...paths, ...posts.map((p) => `/blog/${p.slug}`)].map((p) => ({ url: SITE + p }));
}
