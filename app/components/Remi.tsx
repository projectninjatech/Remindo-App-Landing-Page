import type { ReactNode } from 'react';

export type Look = 'wave' | 'chef' | 'water' | 'sporty' | 'party' | 'medal' | 'sleepy';

const INK = '#3A2147';

const Eyes = () => (
  <g className="remi-eyes">
    <ellipse cx="48" cy="59" rx="5.4" ry="7" fill={INK} />
    <ellipse cx="72" cy="59" rx="5.4" ry="7" fill={INK} />
    <circle cx="50" cy="56.4" r="2" fill="#fff" />
    <circle cx="74" cy="56.4" r="2" fill="#fff" />
  </g>
);
const Smile = () => <path d="M50 70Q60 82 70 70" stroke={INK} strokeWidth="4.4" strokeLinecap="round" fill="none" />;
const Laugh = () => (
  <>
    <path d="M48 69h24c0 9-5 14-12 14s-12-5-12-14Z" fill={INK} />
    <path d="M53 80c3-4 11-4 14 0-4 4-10 4-14 0Z" fill="#FF7352" />
  </>
);

const FACE: Record<Look, ReactNode> = {
  wave: <><Eyes /><Laugh /></>,
  chef: <><Eyes /><Laugh /></>,
  water: <><Eyes /><Smile /></>,
  sporty: <><Eyes /><Smile /></>,
  party: <><Eyes /><Laugh /></>,
  medal: (
    <>
      <path d="M42 60q6-7 12 0M66 60q6-7 12 0" stroke={INK} strokeWidth="3.6" strokeLinecap="round" fill="none" />
      <Laugh />
    </>
  ),
  sleepy: (
    <>
      <path d="M42 60q6 6 12 0M66 60q6 6 12 0" stroke={INK} strokeWidth="3.6" strokeLinecap="round" fill="none" />
      <ellipse cx="60" cy="74" rx="3.5" ry="3" fill={INK} />
    </>
  ),
};

const WEAR: Partial<Record<Look, ReactNode>> = {
  chef: (
    <g transform="translate(60 14) rotate(-6)">
      <path d="M-19 2v-13c-11-1-14-15-3-18 2-10 16-12 21-5 7-7 21-2 20 7 10 4 7 16-2 16v13Z" fill="#fff" />
      <path d="M-19-3h36v6h-36Z" fill="#E3DDF3" />
    </g>
  ),
  water: (
    <g transform="translate(103 56) rotate(8)">
      <path d="M0 0h26l-3 38H3Z" fill="#fff" opacity=".92" />
      <path d="M1.4 14h23.2l-2 21.5H3.6Z" fill="#41AEFF" />
      <path d="M15 14 22-15l8-3" stroke="#FF5D7A" strokeWidth="3.4" fill="none" strokeLinecap="round" />
    </g>
  ),
  sporty: (
    <>
      <path d="M31 41c10-7 48-7 58 0l1.5 8c-12-6-49-6-61 0Z" fill="#FF5D7A" />
      <path d="M33 43.5c12-5 42-5 54 0" stroke="#fff" strokeWidth="2" fill="none" />
    </>
  ),
  party: (
    <g transform="translate(60 18) rotate(-8)">
      <path d="M-16 2 0-36 16 2Z" fill="#5B4BDB" />
      <path d="M-11-10 9-14M-6.5-21 5-23.5" stroke="#FFD75E" strokeWidth="4" />
      <circle cy="-37" r="6" fill="#FF5D7A" />
    </g>
  ),
  medal: (
    <>
      <path d="M42 88 60 110 78 88" stroke="#fff" strokeWidth="6" fill="none" />
      <circle cx="60" cy="108" r="13" fill="#FFD75E" stroke="#fff" strokeWidth="3" />
      <path d="m60 100 2.5 5 5.5.8-4 3.900 1 5.5-5-2.600-5 2.600 1-5.5-4-3.900 5.5-.8Z" fill="#E8743B" />
    </>
  ),
  sleepy: (
    <>
      <path d="M34 33C38 4 74-6 104 20c-12-4-20 0-20 12Z" fill="#7C6BFF" />
      <path d="M31 32c14-8 44-8 58 0v7c-14-7-44-7-58 0Z" fill="#fff" />
      <circle cx="105" cy="22" r="7" fill="#fff" />
    </>
  ),
};

/** Remi, the Remindo bell. Drawn on a 120 x 120 grid with room around it for hats. */
export function Remi({ look = 'wave', className = '' }: { look?: Look; className?: string }) {
  const id = `remi-${look}`;
  return (
    <svg viewBox="-20 -36 170 160" className={`remi remi-${look} ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="#FFE08A" />
          <stop offset="1" stopColor="#FF8E3C" />
        </linearGradient>
      </defs>
      <g className="remi-swing">
        <circle className="remi-clapper" cx="60" cy="98" r="12" fill="#D9541E" />
        <circle cx="60" cy="13" r="7.5" fill="#D9541E" />
        <path
          d="M60 16C38 16 28 33 28 53v18c0 8-9 11-9 19 0 4 3 6 7 6h68c4 0 7-2 7-6 0-8-9-11-9-19V53c0-20-10-37-32-37Z"
          fill={`url(#${id})`}
        />
        <path d="M41 34c4-7 10-10 16-10" stroke="#FFF6DC" strokeWidth="5" strokeLinecap="round" fill="none" />
        <ellipse cx="40" cy="70" rx="6.5" ry="4.4" fill="#FF7352" opacity=".7" />
        <ellipse cx="80" cy="70" rx="6.5" ry="4.4" fill="#FF7352" opacity=".7" />
        {FACE[look]}
        {WEAR[look]}
      </g>
    </svg>
  );
}
