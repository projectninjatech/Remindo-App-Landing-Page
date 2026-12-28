'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { STORE } from '../site';

const LINKS = [
  { href: '/#reminders', label: 'Reminders' },
  { href: '/#premium', label: 'Free & Premium' },
  { href: '/#questions', label: 'Questions' },
  { href: '/contact-us', label: 'Contact' },
];

function clock(minutes: number) {
  const m = Math.round(minutes / 5) * 5;
  const h = Math.floor(m / 60) % 24;
  return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

/** The time of day at the middle of the window. Scenes carry their time in data-minutes. */
function timeNow() {
  const middle = window.innerHeight / 2;
  const scenes = [...document.querySelectorAll<HTMLElement>('[data-minutes]')].map(el => {
    const box = el.getBoundingClientRect();
    return { at: box.top + box.height / 2, min: Number(el.dataset.minutes) };
  });
  if (!scenes.length) return null;
  if (middle <= scenes[0].at) return scenes[0].min;
  for (let i = 1; i < scenes.length; i++) {
    const a = scenes[i - 1];
    const b = scenes[i];
    if (middle <= b.at) return a.min + ((middle - a.at) / (b.at - a.at)) * (b.min - a.min);
  }
  return scenes[scenes.length - 1].min;
}

export function Nav({ withClock = false }: { withClock?: boolean }) {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState('7:00 AM');
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!withClock) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const t = timeNow();
      if (t !== null) setTime(clock(t));
    };
    const ask = () => {
      frame ||= requestAnimationFrame(update);
    };
    ask();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, [withClock]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const outside = (e: PointerEvent) => !bar.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener('keydown', key);
    window.addEventListener('pointerdown', outside);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('pointerdown', outside);
    };
  }, [open]);

  return (
    <header className="nav" ref={bar}>
      <Link href="/" className="brand" aria-label="Remindo home">
        <Image src="/screens/icon.webp" alt="" width={36} height={36} priority />
        <span>Remindo</span>
      </Link>
      {withClock && <span className="nav-clock" aria-hidden="true">{time}</span>}
      <nav id="menu" className={open ? 'open' : ''} aria-label="Main">
        {LINKS.map(l => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
      </nav>
      <a href={STORE} className="nav-get">Get the app</a>
      <button type="button" className="nav-menu" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  );
}
