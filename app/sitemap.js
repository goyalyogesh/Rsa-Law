import { getPosts, SITE } from '@/lib/data';
import { SERVICES } from '@/lib/services';
export const dynamic = 'force-dynamic';
export default async function sitemap() {
  const paths = ['', '/about', '/services', '/blog', '/criminal-court-zoom-links', '/book', '/contact', '/privacy-policy', '/terms'];
  const posts = await getPosts(100);
  return [
    ...paths.map((p) => ({ url: SITE + p })),
    ...SERVICES.flatMap((s) => [`/services/${s.slug}`, ...s.matters.map((m) => `/services/${s.slug}/${m.slug}`)]).map((p) => ({ url: SITE + p })),
    ...posts.map((p) => ({ url: `${SITE}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
