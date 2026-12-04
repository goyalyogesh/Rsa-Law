'use client';
import { useState } from 'react';

// Posts to Contact Form 7 on the same domain. CF7's default form has four fields,
// so appointment details are folded into the message.
export default function RequestForm({ action, formId, areas, booking }) {
  const [state, setState] = useState({ status: 'idle', note: '' });

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = Object.fromEntries(new FormData(form));
    const lines = [`Phone: ${v.phone || '-'}`];
    if (booking) lines.push(`Practice area: ${v.area}`, `Preferred date: ${v.date}`, `Preferred time: ${v.time}`);
    lines.push('', v.message || '-');
    const body = new FormData();
    Object.entries({
      'your-name': v.name, 'your-email': v.email,
      'your-subject': booking ? `Appointment request: ${v.area}` : 'Website enquiry',
      'your-message': lines.join('\n'), your_website: v.your_website,
      _wpcf7: String(formId), _wpcf7_version: '6.0', _wpcf7_locale: 'en_US',
      _wpcf7_unit_tag: `wpcf7-f${formId}-o1`, _wpcf7_container_post: '0',
    }).forEach(([k, val]) => body.append(k, val));
    setState({ status: 'sending', note: 'Sending…' });
    try {
      const res = await fetch(action, { method: 'POST', body });
      const data = await res.json();
      if (data.status !== 'mail_sent') {
        const why = data.status === 'validation_failed' ? 'Please check your details and try again.' : 'Your message could not be sent. Please call or email us.';
        return setState({ status: 'error', note: why });
      }
      form.reset();
      setState({ status: 'sent', note: booking ? 'Request sent. Your time is not confirmed until we reply.' : 'Message sent. Thank you.' });
    } catch {
      setState({ status: 'error', note: 'Your message could not be sent. Please call or email us.' });
    }
  }

  return (
    <form className="form" onSubmit={submit}>
      <label>Full name<input name="name" required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Phone<input name="phone" type="tel" required={booking} autoComplete="tel" /></label>
      {booking && (
        <>
          <label>Practice area<select name="area" required>{areas.map((a) => <option key={a}>{a}</option>)}</select></label>
          <label>Preferred date<input name="date" type="date" required /></label>
          <label>Preferred time<select name="time">{['Morning', 'Afternoon', 'Evening'].map((t) => <option key={t}>{t}</option>)}</select></label>
        </>
      )}
      <label className="full">{booking ? 'Briefly, what do you need help with? (optional)' : 'Message'}<textarea name="message" rows="5" required={!booking} maxLength="1500" /></label>
      <div className="hp" aria-hidden="true"><label>Leave empty<input name="your_website" tabIndex="-1" autoComplete="off" /></label></div>
      <p className="full small">Please do not include confidential details. Sending this form does not create a lawyer-client relationship. See our <a href="/privacy-policy">privacy policy</a>.</p>
      <div className="full"><button className="btn btn-gold" disabled={state.status === 'sending'}>{booking ? 'Request appointment' : 'Send message'}</button></div>
      <p className={`full note ${state.status}`} role="status">{state.note}</p>
    </form>
  );
}
