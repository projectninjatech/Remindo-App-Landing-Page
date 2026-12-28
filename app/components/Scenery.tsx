export function Cloud({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 214 118" className={`cloud ${className}`} fill="currentColor" aria-hidden="true">
      <circle cx="40" cy="78" r="38" />
      <circle cx="86" cy="54" r="54" />
      <circle cx="144" cy="70" r="44" />
      <circle cx="184" cy="86" r="30" />
      <rect x="2" y="74" width="212" height="42" rx="21" />
    </svg>
  );
}

/** Fixed positions, so the server and the browser draw the same sky. */
const STARS = Array.from({ length: 70 }, (_, i) => ({
  x: (i * 61.803) % 100,
  y: (i * 38.197 + (i % 7) * 3) % 92,
  r: [1, 1.5, 2, 3][i % 4],
}));

export function Stars() {
  return (
    <div className="stars" aria-hidden="true">
      {STARS.map((s, i) => (
        <i key={i} style={{ left: `${s.x.toFixed(2)}%`, top: `${s.y.toFixed(2)}%`, width: s.r, height: s.r, animationDelay: `${i % 5}s` }} />
      ))}
    </div>
  );
}

export function Moon() {
  return (
    <svg viewBox="-150 -150 300 300" className="moon" aria-hidden="true">
      <circle r="150" fill="#FFF3C9" opacity=".12" />
      <circle r="100" fill="#FFF3C9" />
      <circle cx="-30" cy="-20" r="18" fill="#EADCA4" />
      <circle cx="24" cy="34" r="25" fill="#EADCA4" />
      <circle cx="-34" cy="42" r="10" fill="#EADCA4" />
    </svg>
  );
}

function Tree({ x, y, s, c }: { x: number; y: number; s: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-7" y="-60" width="14" height="70" rx="6" fill="#2B1A4F" />
      <ellipse cy="-108" rx="46" ry="66" fill={c} />
      <ellipse cx="-14" cy="-126" rx="16" ry="26" fill="#fff" opacity=".07" />
    </g>
  );
}

/** The ground at the end of the day: hills, trees and a house with the light still on. */
export function NightGround() {
  return (
    <svg viewBox="0 0 1600 380" className="ground" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M0 190C220 90 420 130 640 190s420 60 620-10 260-60 340-30v230H0Z" fill="#2D2275" />
      <Tree x={250} y={190} s={1.1} c="#3F2A86" />
      <Tree x={1130} y={232} s={0.9} c="#3F2A86" />
      <Tree x={690} y={250} s={1.15} c="#4A3196" />
      <path d="M0 280C260 200 520 230 800 270s560 30 800-30v140H0Z" fill="#1E1758" />
      <g transform="translate(870 285) scale(1.25)">
        <rect x="-54" y="-86" width="108" height="100" fill="#E9DBFF" />
        <path d="M-70-82 0-140 70-82Z" fill="#7C6BFF" />
        <rect className="window" x="-34" y="-64" width="30" height="32" rx="4" fill="#FFD75E" />
        <path d="M12 14v-52a14 14 0 0 1 28 0v52Z" fill="#3D2BB5" />
      </g>
    </svg>
  );
}

export function Hill({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 120" className={`hill ${className}`} preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 70C280 0 560 10 840 56s520 40 760-16v80H0Z" fill="currentColor" />
    </svg>
  );
}
