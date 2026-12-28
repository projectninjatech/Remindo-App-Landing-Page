import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Nav } from './Nav';
import { Remi, type Look } from './Remi';
import { Cloud, Hill } from './Scenery';

/** The quiet layout for legal and contact pages. */
export function PaperPage({ title, note, look, children }: { title: string; note: string; look: Look; children: ReactNode }) {
  return (
    <div className="paper">
      <Nav />
      <div className="paper-top">
        <Cloud className="c1" />
        <Cloud className="c2" />
        <Remi look={look} />
        <h1>{title}</h1>
        <p>{note}</p>
        <Hill />
      </div>
      <main className="prose">{children}</main>
      <Footer />
    </div>
  );
}
