import type { Metadata } from 'next';
import Link from 'next/link';
import { PaperPage } from './components/PaperPage';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <PaperPage title="Remi forgot this one" note="There is no page at this address." look="sleepy">
      <p>If you followed an event link, open it on an iPhone or iPad that has Remindo installed. Otherwise, <Link href="/">go to the home page</Link>.</p>
    </PaperPage>
  );
}
