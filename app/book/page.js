import { AREAS, PHONE, TEL } from '@/lib/data';
import { TitleBand, FORM_ID, formAction } from '@/components/Blocks';
import RequestForm from '@/components/RequestForm';

export const metadata = { title: 'Book an Appointment | RSA LAW', description: 'Book an appointment with RSA LAW for criminal defence, real estate, immigration or notary services in Ontario.', alternates: { canonical: '/book' } };

export default function Book() {
  return (
    <>
      <TitleBand title="Book an appointment" intro="Tell us when suits you. This is a request: we will reply to confirm the time." />
      <section className="section">
        <div className="wrap narrow">
          <p>Urgent matter or a deadline? Call <a href={TEL}>{PHONE}</a>.</p>
          <RequestForm booking action={formAction} formId={FORM_ID} areas={AREAS} />
        </div>
      </section>
    </>
  );
}
