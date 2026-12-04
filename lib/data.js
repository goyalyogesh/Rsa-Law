// The only place that talks to WordPress. Content is edited at /cms/wp-admin.
import { decodeHTML } from 'entities';

export const SITE = 'https://rsalaw.ca';
const API = process.env.WP_API || `${SITE}/cms/wp-json/wp/v2`;
export const FORM_URL = '/cms/wp-json/contact-form-7/v1/contact-forms';
export const PHONE = '437-733-1677';
export const TEL = 'tel:+14377331677';
export const WHATSAPP = `https://wa.me/14377331677?text=${encodeURIComponent('Hello RSA LAW, I would like to ask about your services.')}`;
// Google Analytics measurement ID. Empty = no tracking.
export const GA_ID = 'G-TCM40S0S5L';
export const EMAIL = 'sourabhahujalawyer@gmail.com';
// Keep identical to the Google Business Profile listing.
export const ADDRESS = { street: '30 Windermere Ct', city: 'Brampton', region: 'ON', postal: 'L6X 2L6' };
export const ADDRESS_LINE = `${ADDRESS.street}, ${ADDRESS.city}, ${ADDRESS.region} ${ADDRESS.postal}`;
export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_LINE)}`;
// Order here is the order shown across the site.
export const PRACTICE = [
  { id: 'criminal', slug: 'criminal-law', icon: 'scales', title: 'Criminal law', intro: 'Defence for people charged with an offence in Ontario.',
    items: ['Impaired driving, over 80 and dangerous driving', 'Assault and domestic charges', 'Criminal harassment and threats', 'Theft and fraud', 'Drug and weapons offences', 'Bail hearings and peace bonds'] },
  { id: 'real-estate', slug: 'real-estate-law', icon: 'home', title: 'Real estate law', intro: 'Legal work for buying, selling and financing property.',
    items: ['Home and condo purchases', 'Property sales', 'Mortgage refinancing', 'Title transfers', 'Pre-construction agreement review', 'Lease review'] },
  { id: 'immigration', slug: 'immigration-law', icon: 'globe', title: 'Immigration law', intro: 'Applications and challenges to immigration decisions.',
    items: ['Visitor, study and work permits', 'Permanent residency', 'Family sponsorship', 'Citizenship', 'Judicial review and Federal Court appeals', 'Stays of removal'] },
];
export const AREAS = ['Criminal charge or bail', 'Impaired or dangerous driving', 'Home purchase or sale', 'Refinance or title transfer', 'Immigration application', 'Immigration appeal or removal', 'Notary service', 'Something else'];

async function get(path) {
  const res = await fetch(`${API}/${path}`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`WordPress ${res.status} for ${path}`);
  return res.json();
}

const text = (s = '') => decodeHTML(s.replace(/<[^>]+>/g, '')).trim();

function map(item) {
  const media = item._embedded?.['wp:featuredmedia']?.[0];
  return {
    slug: item.slug,
    date: item.date,
    modified: item.modified,
    title: text(item.title.rendered),
    excerpt: text(item.excerpt?.rendered),
    html: item.content.rendered,
    image: media?.source_url ? { src: media.source_url.replace(/^http:/, 'https:'), alt: media.alt_text || '' } : null,
    seoTitle: item.yoast_head_json?.title && decodeHTML(item.yoast_head_json.title),
    seoDescription: item.yoast_head_json?.description && decodeHTML(item.yoast_head_json.description),
  };
}

export const getPosts = async (n = 20) => (await get(`posts?_embed&per_page=${n}`)).map(map);
export const getPost = async (slug) => (await get(`posts?_embed&slug=${encodeURIComponent(slug)}`)).map(map)[0];
export const getPage = async (slug) => (await get(`pages?slug=${encodeURIComponent(slug)}`)).map(map)[0];

export function meta(item, path, fallback) {
  const title = item?.seoTitle || `${item?.title || fallback} | RSA LAW`;
  const description = item?.seoDescription || item?.excerpt || undefined;
  return { title: { absolute: title }, description, alternates: { canonical: path }, openGraph: { title, description, url: path, siteName: 'RSA LAW', locale: 'en_CA', images: [item?.image?.src || '/og.jpg'] } };
}
