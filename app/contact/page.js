import { PHONE, TEL, EMAIL } from '@/lib/data';
import { TitleBand, FORM_ID, formAction } from '@/components/Blocks';
import RequestForm from '@/components/RequestForm';

export const metadata = { title: 'Contact | RSA LAW', description: 'Contact RSA LAW in Ontario by phone, email or message.', alternates: { canonical: '/contact' } };

export default function Contact() {
  return (
    <>
      <TitleBand title="Contact" intro="Call, email or send a message." />
      <section className="section">
        <div className="wrap narrow">
          <p><strong>Phone:</strong> <a href={TEL}>{PHONE}</a><br /><strong>Email:</strong> <a href={`mailto:${EMAIL}`}>{EMAIL}</a><br /><strong>Location:</strong> Ontario, Canada</p>
          <RequestForm action={formAction} formId={FORM_ID} />
        </div>
      </section>
    </>
  );
}
