'use client';

import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { EMAIL, PHONE, SERVICES, T, TEXT, WHATSAPP } from '../lib/content';

export type Form = { name: string; phone: string; email: string; message: string };
export const emptyForm: Form = { name: '', phone: '', email: '', message: '' };

type Props = {
  t: (x: T) => string; picks: boolean[]; toggle: (i: number) => void; form: Form; setForm: (f: Form) => void;
  picked: string[]; waHref: string; clear: () => void; preview: boolean;
};

export default function Contact({ t, picks, toggle, form, setForm, picked, waHref, clear, preview }: Props) {
  const [note, setNote] = useState<T | null>(null);
  const [busy, setBusy] = useState(false);
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (new FormData(e.currentTarget).get('website')) return; // filled only by bots
    if (!form.name.trim() || !(form.phone.trim() || form.email.trim())) return setNote(TEXT.missing);
    if (preview) return setNote(['This is a preview, so no email was sent. It works on the live site.', 'මේක preview එකක්, ඊමේල් එකක් ගියේ නැහැ. Live සයිට් එකේ වැඩ කරනවා.']);
    setBusy(true); setNote(null);
    try {
      await emailjs.send('service_b7hmsyf', 'template_71x0vug', {
        from_name: form.name, phone_number: form.phone, reply_to: form.email,
        message: (picked.length ? `Services: ${picked.join(', ')}\n\n` : '') + form.message,
      }, 'QVwgFfsI2OGHswHez');
      clear(); setNote(TEXT.sent);
    } catch (err) { console.error('EmailJS', err); setNote(TEXT.failed); }
    setBusy(false);
  };

  return (
    <section id="contact"><div className="w ct">
      <div><h2>{t(TEXT.contact)}</h2><a className="big" href={`tel:+${WHATSAPP}`}>{PHONE}</a><a className="ml" href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
      <form onSubmit={send} noValidate>
        <fieldset aria-label="Services">{SERVICES.map((s, i) => <label className="chip" key={i}><input type="checkbox" checked={picks[i]} onChange={() => toggle(i)} /><span>{t(s.name)}</span></label>)}</fieldset>
        <input value={form.name} onChange={set('name')} autoComplete="name" placeholder={t(TEXT.name)} aria-label={t(TEXT.name)} />
        <input value={form.phone} onChange={set('phone')} type="tel" autoComplete="tel" placeholder={t(TEXT.phone)} aria-label={t(TEXT.phone)} />
        <input value={form.email} onChange={set('email')} type="email" autoComplete="email" placeholder={t(TEXT.email)} aria-label={t(TEXT.email)} />
        <textarea value={form.message} onChange={set('message')} rows={3} placeholder={t(TEXT.message)} aria-label={t(TEXT.message)} />
        <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="two"><a className="btn" href={waHref}>{t(TEXT.wa)}</a><button className="btn sm" disabled={busy}>{t(busy ? TEXT.sending : TEXT.mail)}</button></div>
        <p id="note" role="status">{note && t(note)}</p>
      </form>
    </div></section>
  );
}
