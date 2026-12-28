import { Mail, Send } from 'lucide-react';
import type { Metadata } from 'next';
import { PaperPage } from '../components/PaperPage';
import { EMAIL } from '../site';

export const metadata: Metadata = { title: 'Contact', description: 'Get help with Remindo, report a problem or share an idea.', alternates: { canonical: '/contact-us' } };

export default function Contact() {
  return (
    <PaperPage title="Say hello" note="Help, problems and ideas are all welcome." look="wave">
      <div className="ways">
        <a href={`mailto:${EMAIL}?subject=Remindo`}><Mail /><span><b>Email</b><span>{EMAIL}</span></span></a>
        <a href="mailto:imran.spr@gmail.com?subject=Remindo"><Mail /><span><b>Second email</b><span>imran.spr@gmail.com</span></span></a>
        <a href="https://t.me/imranengg" rel="noopener"><Send /><span><b>Telegram</b><span>@imranengg</span></span></a>
      </div>
      <p>We usually reply within 2 to 3 business days.</p>
      <h2>Before you write</h2>
      <ul>
        <li><b>A reminder did not ring:</b> open Settings, then Apps, then Remindo, then Notifications, and check that they are allowed. A Focus such as Do Not Disturb can also silence them.</li>
        <li><b>Premium is missing:</b> in Remindo, open Me and tap Restore purchase. Use the Apple Account you bought it with.</li>
        <li><b>Cancel a subscription:</b> open Settings, tap your name, then Subscriptions, then Remindo.</li>
        <li><b>Get a refund:</b> Apple handles refunds at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.</li>
      </ul>
    </PaperPage>
  );
}
