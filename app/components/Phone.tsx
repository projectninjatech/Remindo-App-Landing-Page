import Image from 'next/image';
import type { ReactNode } from 'react';

export function Phone({ screen, alt, first = false, children }: { screen?: string; alt?: string; first?: boolean; children?: ReactNode }) {
  return (
    <div className="phone">
      <div className="phone-screen">
        {screen && (
          <Image src={`/screens/${screen}.webp`} alt={alt ?? ''} width={720} height={1564} sizes="(max-width: 720px) 70vw, 320px" priority={first} />
        )}
        {children}
        <span className="island" />
      </div>
    </div>
  );
}

/** A Remindo alert, as it looks on the phone. */
export function Alert({ title, text, className = '' }: { title: string; text: string; className?: string }) {
  return (
    <div className={`alert ${className}`}>
      <Image src="/screens/icon.webp" alt="" width={44} height={44} />
      <p>
        <b>{title}</b>
        <span>{text}</span>
      </p>
      <time>now</time>
    </div>
  );
}
