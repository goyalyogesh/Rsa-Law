import Link from 'next/link';
import { PHONE, TEL, FORM_URL } from '@/lib/data';

export const FORM_ID = Number(process.env.CF7_FORM_ID || 5);
export const formAction = `${FORM_URL}/${FORM_ID}/feedback`;

export function TitleBand({ title, intro }) {
  return <div className="band"><div className="wrap"><h1>{title}</h1>{intro && <p>{intro}</p>}</div></div>;
}

export function PostCards({ posts }) {
  return (
    <ul className="grid three">
      {posts.map((p) => (
        <li key={p.slug} className="card post">
          {p.image && <img src={p.image.src} alt={p.image.alt} loading="lazy" />}
          <div>
            <h3><Link href={`/blog/${p.slug}`}>{p.title}</Link></h3>
            <p>{p.excerpt}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function BookBanner() {
  return (
    <section className="section navy center">
      <div className="wrap">
        <h2>Talk to us about your matter</h2>
        <p>Request a time that suits you. We will reply to confirm.</p>
        <div className="actions"><Link href="/book" className="btn btn-gold">Book an appointment</Link><a href={TEL} className="btn btn-line">Call {PHONE}</a></div>
      </div>
    </section>
  );
}
