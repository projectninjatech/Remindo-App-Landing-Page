import Link from 'next/link';
import { COMPANY, STORE } from '../site';

export function Footer() {
  return (
    <footer className="footer">
      <p className="footer-name">Remindo</p>
      <nav aria-label="Footer">
        <a href={STORE}>App Store</a>
        <Link href="/contact-us">Contact</Link>
        <Link href="/privacy-policy">Privacy Policy</Link>
        <Link href="/terms-of-service">Terms of Service</Link>
      </nav>
      <p className="small">© 2026–2027 {COMPANY}. Apple, the Apple logo, iPhone, iPad and App Store are trademarks of Apple Inc.</p>
    </footer>
  );
}
