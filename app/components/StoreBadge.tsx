import { STORE } from '../site';

export function StoreBadge({ className = '' }: { className?: string }) {
  return (
    <a href={STORE} className={`badge ${className}`}>
      {/* Apple's own artwork. Its rules do not allow changing the shape or the colors. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/app-store-badge.svg" alt="Download on the App Store" width={180} height={60} />
    </a>
  );
}
