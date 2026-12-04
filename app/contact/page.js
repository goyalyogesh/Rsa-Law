import { PHONE, TEL, EMAIL, ADDRESS_LINE, MAP_URL } from '@/lib/data';
import { TitleBand, FORM_ID, formAction } from '@/components/Blocks';
import RequestForm from '@/components/RequestForm';

export const metadata = { title: 'Contact | RSA LAW', description: 'Contact RSA LAW, 30 Windermere Ct, Brampton, Ontario, by phone, email or message.', alternates: { canonical: '/contact' } };

export default function Contact() {
  return (
    <>
      <TitleBand title="Contact" intro="Call, email or send a message." />
      <section className="section">
        <div className="wrap narrow">
          <p><strong>Phone:</strong> <a href={TEL}>{PHONE}</a><br /><strong>Email:</strong> <a href={`mailto:${EMAIL}`}>{EMAIL}</a><br /><strong>Address:</strong> {ADDRESS_LINE} (<a href={MAP_URL} target="_blank" rel="noopener noreferrer">view on Google Maps</a>)</p>
          <RequestForm action={formAction} formId={FORM_ID} />
        </div>
      </section>
    </>
  );
}
