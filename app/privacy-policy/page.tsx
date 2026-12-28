import type { Metadata } from 'next';
import Link from 'next/link';
import { PaperPage } from '../components/PaperPage';
import { COMPANY, EMAIL } from '../site';

export const metadata: Metadata = { title: 'Privacy Policy', description: 'What Remindo keeps on your device, what it sends, and why.', alternates: { canonical: '/privacy-policy' } };

export default function PrivacyPolicy() {
  return (
    <PaperPage title="Privacy Policy" note="Last updated: December 28, 2026" look="wave">
      <div className="short">
        <p><b>The short version:</b></p>
        <ul>
          <li>Your reminders, notes and health entries stay on your device. We can’t see them.</li>
          <li>There is no account, no advertising and no tracking across other apps or websites.</li>
          <li>A few technical details are sent so purchases and in-app announcements work. They are listed below.</li>
          <li>We never sell your data.</li>
        </ul>
      </div>

      <h2>1. Who we are</h2>
      <p>Remindo is made by {COMPANY} (“we”, “us”). This policy covers the Remindo app and this website. You can reach us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>

      <h2>2. What stays on your device</h2>
      <p>Remindo saves these things only on your iPhone or iPad:</p>
      <ul>
        <li>reminders, with their titles, notes, dates, times, types and colors</li>
        <li>health reminder settings, water entries, breaks and streaks</li>
        <li>app settings, such as your color theme</li>
      </ul>
      <p>Notifications are created on your device, not on a server. Remindo does not read Apple Health, your contacts, your photos or your location.</p>

      <h2>3. What is sent, and why</h2>
      <p><b>Purchases (Apple and RevenueCat).</b> Apple handles every payment. We never receive your card number or your Apple Account password. We use RevenueCat to check whether Premium is active. When the app runs, RevenueCat receives:</p>
      <ul>
        <li>a random ID made for the app, not your name or email</li>
        <li>your Remindo purchases, trials and renewals</li>
        <li>basic technical details, such as app version, system version, device type, country or region, and IP address</li>
      </ul>
      <p>See the <a href="https://www.revenuecat.com/privacy">RevenueCat privacy policy</a> and the <a href="https://www.apple.com/legal/privacy/">Apple privacy policy</a>.</p>
      <p><b>Announcements (Supabase).</b> The app sometimes shows an event or offer from us. To check for one, it asks our database, hosted by Supabase, for the current announcement. The request does not include your reminders or your name. As with any internet request, the server and the service that hosts the pictures can see your IP address and basic connection details. See the <a href="https://supabase.com/privacy">Supabase privacy policy</a>.</p>
      <p><b>Messages to us.</b> If you email us or write on Telegram, we receive your address or username and what you write. We use it to reply.</p>
      <p><b>This website (Vercel).</b> The site has no analytics and sets no advertising cookies. Our host, Vercel, processes IP addresses and basic request details to deliver the pages and keep them secure. See the <a href="https://vercel.com/legal/privacy-policy">Vercel privacy policy</a>.</p>

      <h2>4. Why we are allowed to use this data</h2>
      <p>Where the law asks for a legal reason, we rely on these: providing the Premium access you asked for, our legitimate interest in running a safe and working app, and legal duties such as keeping purchase records.</p>

      <h2>5. Sharing and other countries</h2>
      <p>We share data only with the services named above, for the purposes described, or when the law requires it. These services may process data outside your country, including in the United States, under the safeguards in their own terms.</p>

      <h2>6. How long data is kept, and how to delete it</h2>
      <ul>
        <li><b>On your device:</b> until you delete it. Deleting the app also deletes the reminders. We keep no copy and can’t bring them back.</li>
        <li><b>Purchase records:</b> for as long as they are needed to provide Premium and to meet legal duties. To ask for deletion, email us with your order date and country, so we can find the record. Never send card details.</li>
        <li><b>Messages:</b> for as long as we need them to help you. You can ask us to delete them.</li>
      </ul>

      <h2>7. Your choices and rights</h2>
      <p>You can turn off notifications at any time in your device settings. Depending on where you live, you may have the right to see, correct, delete or get a copy of your personal data, to object to its use, and to complain to your data protection authority. Email us and we will help.</p>

      <h2>8. Children</h2>
      <p>Remindo is suitable for a general audience, but it is not made specifically for children. We do not knowingly collect personal details from children under 13. If you think a child has sent us personal details, email us and we will delete them.</p>

      <h2>9. Security</h2>
      <p>Data sent by the app and this site travels over an encrypted connection. Reminders on your device are protected by your device’s own security, so use a passcode.</p>

      <h2>10. Changes</h2>
      <p>If this policy changes, we will update this page and the date at the top. If a change is important, we will also tell you in the app.</p>

      <p>Please also read our <Link href="/terms-of-service">Terms of Service</Link>.</p>
    </PaperPage>
  );
}
