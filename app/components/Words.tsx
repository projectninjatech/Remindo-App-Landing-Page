import { Fragment, type CSSProperties } from 'react';

/** A headline whose words rise one after another. */
export function Words({ text }: { text: string }) {
  return text.split(' ').map((w, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className="word" style={{ '--i': i } as CSSProperties}>{w}</span>
    </Fragment>
  ));
}
