import type { Metadata, Viewport } from 'next';
import { Figtree, Fraunces } from 'next/font/google';
import type { ReactNode } from 'react';
import { APP_ID, SITE } from './site';
import './globals.css';

const display = Fraunces({ subsets: ['latin'], axes: ['SOFT', 'WONK', 'opsz'], variable: '--font-display' });
const body = Figtree({ subsets: ['latin'], variable: '--font-body' });

const title = 'Remindo: reminders for tasks, meals, water and breaks';
const description =
  'A cheerful reminder app for iPhone and iPad. Never miss medicine, meals, water, birthdays or bills. Free to start, no account, and your reminders stay on your device.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: title, template: '%s | Remindo' },
  description,
  itunes: { appId: APP_ID },
  openGraph: { type: 'website', siteName: 'Remindo', title, description, url: SITE, images: [{ url: '/share.jpg', width: 1200, height: 630, alt: 'Remindo on an iPhone, with Remi the bell' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/share.jpg'] },
};

export const viewport: Viewport = { themeColor: '#ff9870' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
