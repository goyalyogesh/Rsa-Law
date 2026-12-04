import { TitleBand, BookBanner } from '@/components/Blocks';
import { ROOMS, OFFICIAL, ZOOM_UPDATED } from '@/lib/zoom';

export const metadata = {
  title: 'Brampton Criminal Court Zoom Links | RSA Law',
  description: 'Zoom meeting IDs, passcodes and links for criminal courtrooms at the Brampton Ontario Court of Justice.',
  alternates: { canonical: '/criminal-court-zoom-links' },
};

export default function ZoomLinks() {
  return (
    <>
      <TitleBand title="Criminal Court Zoom Links" intro="Virtual appearance details for the Brampton courthouse, Ontario Court of Justice." />
      <section className="section"><div className="wrap">
        <p className="warn" role="note"><strong>Check before you attend.</strong> Courts change courtrooms, meeting IDs and passcodes without notice. This list was compiled from public listings ({ZOOM_UPDATED}) and is not an official court source. Confirm your details with your court documents, your lawyer or the <a href={OFFICIAL}>official Brampton court page</a>. Missing a court date can lead to a warrant for your arrest.</p>
        <section className="court">
          <h2>Brampton</h2>
          <p>7755 Hurontario Street, Brampton</p>
          <div className="table-scroll" tabIndex={0} role="region" aria-label="Brampton courtrooms">
            <table>
              <thead><tr><th scope="col">Courtroom</th><th scope="col">Court type</th><th scope="col">Meeting ID</th><th scope="col">Passcode</th><th scope="col">Join</th></tr></thead>
              <tbody>
                {ROOMS.map(([room, type, id, code, link]) => (
                  <tr key={room}>
                    <th scope="row">{room}</th><td data-label="Court type">{type}</td><td className="nowrap" data-label="Meeting ID">{id}</td><td data-label="Passcode">{code}</td>
                    <td data-label="Join"><a href={link} target="_blank" rel="noopener noreferrer" aria-label={`Join Brampton courtroom ${room} on Zoom`}>Join</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div></section>
      <BookBanner />
    </>
  );
}
