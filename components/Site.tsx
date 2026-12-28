'use client';

import { useEffect, useRef, useState } from 'react';
import { CHAT, FAQ, PAGES, REVIEWS, SERVICES, STEPS, T, TEXT, WHATSAPP, WORK } from '../lib/content';
import Contact, { emptyForm, Form } from './Contact';

const ICONS: Record<string, React.ReactNode> = {
  flask: <><path d="M78 20H122V80L172 168Q180 186 160 186H40Q20 186 28 168L78 80Z" fill="#ffffff40" /><path d="M50 130H150L172 168Q180 186 160 186H40Q20 186 28 168Z" fill="#fff" /><rect x="68" y="12" width="64" height="16" rx="8" fill="#fff" /></>,
  code: <><rect x="14" y="34" width="172" height="132" rx="20" fill="#ffffff40" /><path d="M78 70 46 100 78 130M122 70 154 100 122 130" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" /></>,
  bars: <><rect x="24" y="96" width="38" height="84" rx="12" fill="#fff" /><rect x="81" y="58" width="38" height="122" rx="12" fill="#ffffff80" /><rect x="138" y="20" width="38" height="160" rx="12" fill="#fff" /></>,
  curve: <><path d="M20 28C60 120 110 160 180 172" fill="none" stroke="#fff" strokeWidth="18" strokeLinecap="round" /><path d="M20 172C90 160 140 110 176 28" fill="none" stroke="currentColor" strokeWidth="18" strokeLinecap="round" /><circle cx="108" cy="133" r="17" fill="#fff" /></>,
};

const ease = (x: number) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const save = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };
const wa = (lines: string[]) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
const Mark = () => <svg aria-hidden="true"><use href="#mark" /></svg>;

export default function Site({ preview = false }: { preview?: boolean }) {
  const [si, setSi] = useState(false);
  const [picks, setPicks] = useState<boolean[]>(SERVICES.map(() => false));
  const [form, setForm] = useState<Form>(emptyForm);
  const [ready, setReady] = useState(false);
  const [has3d, setHas3d] = useState(false);
  const [atForm, setAtForm] = useState(false);
  const show = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const t = (x: T) => x[si ? 1 : 0];

  // remembered language and unsent message
  useEffect(() => {
    try {
      if (localStorage.getItem('jd-lang') === 'si') setSi(true);
      const d = JSON.parse(sessionStorage.getItem('jd-draft') || 'null');
      if (d) { setForm({ ...emptyForm, ...d.form }); setPicks(SERVICES.map((_, i) => !!d.picks[i])); }
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => { document.documentElement.lang = si ? 'si' : 'en'; }, [si]);
  useEffect(() => { if (ready) try { sessionStorage.setItem('jd-draft', JSON.stringify({ form, picks })); } catch {} }, [form, picks, ready]);

  // background colour and 3D both follow the scroll
  useEffect(() => {
    const chapters = [...show.current!.querySelectorAll('.ch')];
    const stageAt = () => {
      let s = 0; const h = innerHeight;
      for (let i = 1; i < chapters.length; i++) s += ease((h * .85 - chapters[i].getBoundingClientRect().top) / (h * .7));
      return s;
    };
    const at = (k: number) => SERVICES[Math.min(SERVICES.length, k) - 1];
    // light mode: full colour. dark mode: a deep tint, with the colour as a spotlight behind the object.
    const colour = (k: number) => (k < 1 ? 'var(--bg)' : `light-dark(${at(k).colour}, color-mix(in srgb, ${at(k).colour} 16%, #000d22))`);
    const glow = (k: number) => (k < 1 ? '#ffffff40' : at(k).glow || at(k).colour);
    const paint = () => {
      const s = stageAt(), i = Math.floor(s);
      show.current!.style.background = `color-mix(in srgb, ${colour(i + 1)} ${(s - i) * 100}%, ${colour(i)})`;
      show.current!.style.setProperty('--glow', `color-mix(in srgb, ${glow(i + 1)} ${(s - i) * 100}%, ${glow(i)})`);
    };
    paint();
    addEventListener('scroll', paint, { passive: true });
    addEventListener('resize', paint);
    let stop: (() => void) | undefined, gone = false;
    import('../lib/scene').then(m => {
      if (gone) return;
      stop = m.startScene(pin.current!, stageAt);
      setHas3d(true);
    }).catch(() => {}); // no WebGL: the flat logo stays
    return () => { gone = true; stop?.(); removeEventListener('scroll', paint); removeEventListener('resize', paint); };
  }, []);

  // the floating button steps aside when the contact form is on screen
  useEffect(() => {
    const io = new IntersectionObserver(e => setAtForm(e[0].isIntersecting), { rootMargin: '0px 0px -25% 0px' });
    io.observe(document.getElementById('contact')!);
    return () => io.disconnect();
  }, []);

  const toggle = (i: number) => setPicks(p => p.map((v, k) => (k === i ? !v : v)));
  const picked = SERVICES.filter((_, i) => picks[i]).map(s => s.name[0]);
  const need = picked.length ? [`I need: ${picked.join(', ')}`] : [];
  const theme = () => {
    const r = document.documentElement;
    r.dataset.mode = getComputedStyle(r).getPropertyValue('--dark').trim() === '1' || r.dataset.mode === 'dark' ? 'light' : 'dark';
    save('jd-theme', r.dataset.mode);
  };

  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><defs>
        <linearGradient id="gj" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#04c4ff" /><stop offset="1" stopColor="#0060f0" /></linearGradient>
        <linearGradient id="gd" x1="1" y1="0" x2="0" y2="1"><stop stopColor="#ffc83a" /><stop offset="1" stopColor="#ff6200" /></linearGradient>
        <symbol id="mark" viewBox="296 298 660 412">
          <path fill="url(#gj)" d="M458 302H560V560C560 650 500 706 424 706 370 706 328 684 301 646L348 586C366 610 388 622 412 622 442 622 458 604 458 566Z" />
          <path fill="url(#gd)" d="M584 302H750A201 201 0 0 1 750 704H584V578C584 522 628 492 675 428V626H750A110 123 0 0 0 750 379H706C692 379 682 384 671 393L584 467Z" />
        </symbol>
      </defs></svg>

      <header><div className="w">
        <a className="logo" href="#top" aria-label="JD Solution"><Mark /><span>JD Solution</span></a>
        <button className="tool" lang={si ? 'en' : 'si'} aria-label="Switch language" onClick={() => { setSi(!si); save('jd-lang', si ? 'en' : 'si'); }}>{si ? 'English' : 'සිංහල'}</button>
        <button className="tool" aria-label="Switch light or dark theme" onClick={theme}><svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.4" fill="currentColor" /><path d="M12 2V4M12 20V22M2 12H4M20 12H22M5 5 6.4 6.4M17.6 17.6 19 19M5 19 6.4 17.6M17.6 6.4 19 5" /></svg><svg className="moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 14.6A9 9 0 0 1 9.4 3.5 9 9 0 1 0 20.5 14.6Z" /></svg></button>
      </div></header>

      <main id="top">
        <div id="show" ref={show}>
          <div id="pin" ref={pin} aria-hidden="true"><div id="glow" />{!has3d && <svg id="stand" viewBox="0 0 660 412"><use href="#mark" /></svg>}</div>
          <div id="txt">
            <section className="ch"><div className="w"><h1>{t(TEXT.title)}</h1><p>{t(TEXT.lead)}</p><a className="btn" href="#contact">{t(TEXT.start)}</a></div></section>
            {SERVICES.map((s, i) => (
              <section className="ch" key={i} data-c={s.dark ? 'd' : 'l'}><div className="w">
                <h2>{t(s.name)}</h2><p>{t(s.line)}</p>
                <button className="btn add" aria-pressed={picks[i]} onClick={() => toggle(i)}>{t(picks[i] ? TEXT.added : TEXT.need)}</button>
              </div></section>
            ))}
          </div>
        </div>

        <section id="pages"><div className="w"><h2>{t(TEXT.pages)}</h2><div className="cl">
          {PAGES.map(p => (
            <a key={p.name} href={p.href} style={{ '--c': p.colour, '--fg': p.dark ? '#001736' : '#fff' } as React.CSSProperties}>
              <svg viewBox="0 0 200 200" aria-hidden="true">{ICONS[p.icon]}</svg><b>{p.name}</b><span>{t(p.subject)}</span>
            </a>
          ))}
        </div></div></section>

        {WORK.length > 0 && <section id="work"><div className="w"><h2>{t(TEXT.work)}</h2><div className="grid">
          {WORK.map(w => (
            <figure key={w.src}>
              {/\.(mp4|webm)$/i.test(w.src) ? <video src={w.src} poster={w.poster} controls playsInline preload="metadata" /> : <img src={w.src} alt={t(w.title)} loading="lazy" />}
              <figcaption>{t(w.title)}<span>{w.client}</span></figcaption>
            </figure>
          ))}
        </div></div></section>}

        {REVIEWS.length > 0 && <section id="reviews"><div className="w"><h2>{t(TEXT.reviews)}</h2><div className="grid">
          {REVIEWS.map(r => <blockquote key={r.name}>{t(r.text)}<footer>{r.name}</footer></blockquote>)}
        </div></div></section>}

        <section id="packages"><div className="w pk">
          <div><h2>{t(TEXT.packTitle)}</h2><p>{t(TEXT.packText)}</p>
            <a className="btn" href={wa(['Hi JD Solution! Please send me your packages and prices.', ...need])}>{t(TEXT.packBtn)}</a></div>
          <div className="chat" aria-hidden="true">{CHAT.map((c, i) => <span key={i}>{t(c)}</span>)}</div>
        </div></section>

        <section id="how"><div className="w">
          <h2>{t(TEXT.how)}</h2>
          <ol className="steps">{STEPS.map((s, i) => <li key={i}><i aria-hidden="true">{i + 1}</i><div><b>{t(s.title)}</b>{t(s.line)}</div></li>)}</ol>
          <div className="faq"><h2>{t(TEXT.faq)}</h2><div>{FAQ.map((f, i) => <details key={i} open={i === 0}><summary>{t(f.q)}</summary><p>{t(f.a)}</p></details>)}</div></div>
        </div></section>

        <Contact t={t} picks={picks} toggle={toggle} form={form} setForm={setForm} picked={picked} preview={preview}
          waHref={wa(['Hi JD Solution!', ...need, ...([['Name', form.name], ['Phone', form.phone], ['Email', form.email], ['Message', form.message]].filter(x => x[1].trim()).map(x => `${x[0]}: ${x[1].trim()}`))])}
          clear={() => { setForm(emptyForm); setPicks(SERVICES.map(() => false)); }} />
      </main>

      <footer><div className="w"><Mark /><p>© 2026 JD Solution, Colombo</p>
        <a href="https://www.facebook.com/share/1PKEueYcLN/">Facebook</a><a href="https://www.instagram.com/jdsolutionsl">Instagram</a><a href="https://www.tiktok.com/@jdsolutionsl">TikTok</a></div></footer>
      {!atForm && <a className="fab" href={wa(['Hi JD Solution!', ...need])} aria-label="WhatsApp"><svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3H19Q22 3 22 6V14Q22 17 19 17H11L5 22V17Q2 17 2 14V6Q2 3 5 3Z" /></svg></a>}
    </>
  );
}
