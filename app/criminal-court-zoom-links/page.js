import { TitleBand, BookBanner } from '@/components/Blocks';
import { ROOMS, OFFICIAL, ZOOM_UPDATED } from '@/lib/zoom';

export const metadata = {
  title: 'Brampton Criminal Court Zoom Links | RSA LAW',
  description: 'Zoom meeting IDs, passcodes and links for criminal courtrooms at the Brampton Ontario Court of Justice.',
  alternates: { canonical: '/criminal-court-zoom-links' },
};

export default function ZoomLinks() {
  return (
    <>
      <TitleBand title="Criminal Court Zoom Links" intro="Virtual appearance details for the Brampton courthouse, Ontario Court of Justice." />
      <section className="section"><div className="wrap">
        <div className="prose about-court">
          <p>Many criminal court appearances in Brampton can now be attended remotely. Whether you are representing yourself, supporting a family member or working in the courts, knowing your courtroom and how to join it helps the day go smoothly.</p>
          <h2>Virtual courtrooms</h2>
          <p>Virtual courtrooms became widely used during the COVID-19 pandemic, letting courts keep working when people could not attend in person. They remain part of how many matters are heard. Whether you may appear remotely depends on your matter and the court&apos;s directions, so some dates still require you to attend in person.</p>
          <h2>Brampton court</h2>
          <p>The <a href={OFFICIAL}>Ontario Court of Justice in Brampton</a> publishes court information, including connection details for certain courtrooms. The court also explains <a href="https://www.ontariocourts.ca/ocj/criminal-court/virtual-court-information/">how scheduling and virtual appearances work</a>.</p>
          <h2>Before you join</h2>
          <ul>
            <li>Check your court documents for the date, time and courtroom.</li>
            <li>Test your device, internet connection, camera and microphone, and keep it charged.</li>
            <li>Join early from a quiet, private place, and show your full name on screen.</li>
            <li>Stay muted until your matter is called. Do not record or take screenshots of the proceeding.</li>
            <li>If you cannot connect, contact your lawyer or the court right away.</li>
          </ul>
          <p><a href="#courtrooms">Go to the Brampton courtroom list</a></p>
        </div>
        <p className="warn" role="note"><strong>Check before you attend.</strong> Courts change courtrooms, meeting IDs and passcodes without notice. This list was compiled from public listings ({ZOOM_UPDATED}) and is not an official court source. Confirm your details with your court documents, your lawyer or the <a href={OFFICIAL}>official Brampton court page</a>. Missing a court date can lead to a warrant for your arrest.</p>
        <section className="court" id="courtrooms">
          <h2>Brampton courtroom Zoom details</h2>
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
