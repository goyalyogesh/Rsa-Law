import Link from 'next/link';
import { getPosts, PHONE, TEL, PRACTICE } from '@/lib/data';
import { PostCards, BookBanner, FORM_ID, formAction } from '@/components/Blocks';
import RequestForm from '@/components/RequestForm';

export const dynamic = 'force-dynamic';
export const metadata = { alternates: { canonical: '/' } };

const STEPS = [['Request a time', 'Use the booking form or call us.'], ['Discuss your matter', 'We listen and explain your options plainly.'], ['Agree the next steps', 'You decide how to proceed, knowing what is involved.']];

export default async function Home() {
  const posts = await getPosts(3);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-row">
          <div className="rise">
            <p className="eyebrow">Barrister, Solicitor &amp; Notary Public · Ontario</p>
            <h1>Criminal defence, real estate and immigration law</h1>
            <p className="lead">Charged with an offence, buying or selling a home, or dealing with immigration? RSA Law gives clear, direct advice in Ontario.</p>
            <div className="actions"><Link href="/book" className="btn btn-gold">Book an appointment</Link><a href={TEL} className="btn btn-line">Call {PHONE}</a></div>
          </div>
          <figure className="arch rise">
            <img src="/sourabh-ahuja.jpg" alt="Sourabh Ahuja in a grey suit and red tie" width="1140" height="1200" />
            <figcaption><strong>Sourabh Ahuja</strong>Barrister, Solicitor &amp; Notary Public</figcaption>
          </figure>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow dark">Practice areas</p>
          <h2>How we can help</h2>
          <ul className="grid three">
            {PRACTICE.map((area) => (
              <li key={area.id} className="card service">
                <h3>{area.title}</h3>
                <p>{area.intro}</p>
                <ul>{area.items.map((item) => <li key={item}>{item}</li>)}</ul>
                <Link href={`/services#${area.id}`}>More about {area.title.toLowerCase()}</Link>
              </li>
            ))}
          </ul>
          <div className="card notary">
            <div>
              <h3>Notary services</h3>
              <p>Affidavits and statutory declarations, certified true copies, witnessing signatures, and travel consent and invitation letters.</p>
            </div>
            <Link href="/book" className="btn btn-gold">Book a notary visit</Link>
          </div>
        </div>
      </section>

      <section className="section navy">
        <div className="wrap urgent">
          <div>
            <p className="eyebrow">Criminal defence</p>
            <h2>Charged with an offence?</h2>
            <p>You have the right to speak with a lawyer. Get advice before you discuss the matter, and keep every document you were given, including release conditions and court dates.</p>
            <div className="actions"><a href={TEL} className="btn btn-gold">Call {PHONE}</a></div>
          </div>
          <RequestForm action={formAction} formId={FORM_ID} />
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <h2>How it works</h2>
          <ol className="grid three steps">{STEPS.map(([t, b]) => <li key={t}><h3>{t}</h3><p>{b}</p></li>)}</ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <h2>Meet your lawyer</h2>
          <p>Sourabh Ahuja is a Barrister, Solicitor and Notary Public in Ontario. At RSA Law you get plain-language explanations, careful preparation and regular updates on your file.</p>
          <p><Link href="/about">Read the profile</Link></p>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="section white"><div className="wrap"><h2>Recent articles</h2><PostCards posts={posts} /></div></section>
      )}
      <BookBanner />
    </>
  );
}
