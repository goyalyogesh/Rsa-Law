'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const NAV = [
  ['/', 'Home'], ['/about', 'About'], ['/services', 'Services'],
  [null, 'Resources', [['/blog', 'Blog'], ['/criminal-court-zoom-links', 'Criminal Court Zoom Links']]],
  ['/contact', 'Contact'],
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  useEffect(() => { setOpen(false); setSub(false); }, [path]);
  const link = ([href, label]) => (
    <Link key={href} href={href} aria-current={path === href ? 'page' : undefined} onClick={() => setSub(false)}>{label}</Link>
  );
  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" className="logo"><img src="/logo-mark.svg" alt="" width="48" height="48" /><span>RSA Law<small>Professional Corporation</small></span></Link>
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="nav" className={open ? 'nav open' : 'nav'} aria-label="Main">
          {NAV.map(([href, label, items]) => (items ? (
            <div
              key={label}
              className={sub ? 'drop open' : 'drop'}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setSub(false); }}
              onKeyDown={(e) => { if (e.key === 'Escape') { setSub(false); e.currentTarget.querySelector('button').focus(); } }}
            >
              <button type="button" className={items.some(([h]) => path.startsWith(h)) ? 'drop-btn active' : 'drop-btn'} aria-expanded={sub} aria-controls="resources" onClick={() => setSub(!sub)}>{label}</button>
              <div id="resources" className="drop-menu">{items.map(link)}</div>
            </div>
          ) : link([href, label])))}
          <Link href="/book" className="btn btn-gold">Book now</Link>
        </nav>
      </div>
    </header>
  );
}
