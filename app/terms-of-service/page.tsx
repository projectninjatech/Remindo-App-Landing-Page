import type { Metadata } from 'next';
import Link from 'next/link';
import { PaperPage } from '../components/PaperPage';
import { COMPANY, EMAIL } from '../site';

export const metadata: Metadata = { title: 'Terms of Service', description: 'The rules for using Remindo, including Premium, subscriptions, trials and refunds.', alternates: { canonical: '/terms-of-service' } };

export default function Terms() {
  return (
    <PaperPage title="Terms of Service" note="Last updated: December 28, 2026" look="water">
      <h2>1. Agreement</h2>
      <p>These terms are an agreement between you and {COMPANY} (“we”, “us”) for the Remindo app. By using Remindo, you agree to them and to Apple’s <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">standard license agreement for apps</a>. Our <Link href="/privacy-policy">Privacy Policy</Link> explains how data is handled. If you don’t agree, please don’t use the app.</p>
      <p>If you are under 13, or under the age at which you can make agreements where you live, use Remindo only with permission from a parent or guardian.</p>

      <h2>2. What Remindo does</h2>
      <p>Remindo lets you create reminders for tasks and healthy habits. Your reminders are saved on your device, and no account is needed. We may add, change or remove features over time.</p>

      <h2>3. Not medical advice, and not for emergencies</h2>
      <p>Remindo is a general reminder tool. It is not a medical device and does not give medical advice. Follow the instructions of your doctor or pharmacist.</p>
      <p>A notification can be late or missing, for example because of your notification settings, a Focus, an empty battery, a time change or a system limit. Don’t rely on Remindo alone for medicine or anything else where a missed alert could cause harm.</p>

      <h2>4. Free version and Premium</h2>
      <p>You can use Remindo for free with the limits shown in the app. Premium removes them. The app shows the current price in your currency before you buy. We offer:</p>
      <ul>
        <li><b>Lifetime:</b> one payment, with no renewal. It covers Premium in Remindo for as long as the app is available and supported.</li>
        <li><b>Yearly and Weekly:</b> subscriptions that renew automatically until you cancel.</li>
      </ul>

      <h2>5. Subscriptions and free trials</h2>
      <ul>
        <li>Payment is charged to your Apple Account when you confirm the purchase, or when a free trial ends.</li>
        <li>A subscription renews at the end of each period unless you cancel at least 24 hours before it ends. Your account is charged for the renewal within 24 hours before the end of the period.</li>
        <li>If you are offered a free trial, the app shows its length before you start. Cancel at least 24 hours before the trial ends to avoid being charged.</li>
        <li>To cancel, open Settings on your device, tap your name, then Subscriptions, then Remindo. Deleting the app does not cancel a subscription.</li>
        <li>After you cancel, Premium stays active until the end of the period you paid for.</li>
        <li>If a subscription price goes up, Apple will tell you and ask for your consent when it is required.</li>
        <li>Buying Lifetime does not cancel a subscription you already have. Please cancel it yourself.</li>
      </ul>

      <h2>6. Refunds and restoring a purchase</h2>
      <p>Apple sells and bills all purchases, so refunds are handled by Apple at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>. This does not limit any refund rights you have by law.</p>
      <p>If you change devices or reinstall Remindo, open Me and tap Restore purchase, using the same Apple Account.</p>

      <h2>7. Using the app fairly</h2>
      <p>We give you a personal, non-transferable right to use Remindo on devices you own or control, as Apple’s rules allow. Please don’t break the law with it, copy or resell it, try to get around its limits, or interfere with how it works. You are responsible for your device and for what you save on it.</p>

      <h2>8. Ownership</h2>
      <p>Remindo, its design, its name and Remi the bell belong to {COMPANY} and are protected by law. What you write in your reminders is yours.</p>

      <h2>9. No guarantees</h2>
      <p>We work to keep Remindo reliable, but we provide it “as is” and “as available”. As far as the law allows, we make no promises that it will always be available, free of errors, or right for a particular purpose.</p>

      <h2>10. Limits of our responsibility</h2>
      <p>As far as the law allows, {COMPANY} is not responsible for indirect or consequential losses, lost data, or losses caused by a missed or late reminder. Nothing in these terms limits rights or responsibility that the law does not allow us to limit, including your rights as a consumer.</p>

      <h2>11. About Apple</h2>
      <p>These terms are between you and us, not Apple. We, not Apple, are responsible for Remindo, its support and any claims about it. If the app does not meet a warranty that applies, you can tell Apple, and Apple may refund the purchase price. As far as the law allows, Apple has no other warranty duty for the app. Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them. You confirm that you are not in a country under a U.S. government embargo and are not on a U.S. list of prohibited or restricted parties.</p>

      <h2>12. Law</h2>
      <p>These terms follow the laws of India. If you are a consumer, you also keep the protection of the mandatory laws of the country you live in.</p>

      <h2>13. Changes and ending</h2>
      <p>We may update these terms and will change the date at the top when we do. If a change is important, we will tell you in the app before it applies. You can stop using Remindo at any time by deleting it. If one part of these terms turns out to be invalid, the rest still applies.</p>

      <h2>14. Contact</h2>
      <p>Questions? Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
    </PaperPage>
  );
}
