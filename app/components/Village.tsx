const Tree = ({ x, y, s, c = '#1F8A58' }: { x: number; y: number; s: number; c?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-7" y="-60" width="14" height="70" rx="6" fill="#7A4A2C" />
    <ellipse cy="-108" rx="46" ry="66" fill={c} />
    <ellipse cx="-14" cy="-126" rx="16" ry="26" fill="#fff" opacity=".13" />
  </g>
);

/** The same village as at night, on the next morning. */
export function Village() {
  return (
    <svg viewBox="0 0 1600 400" className="village" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M0 200C220 100 420 140 640 200s420 60 620-10 260-60 340-30v400H0Z" fill="#6FCF97" />
        <Tree x={250} y={190} s={1} /><Tree x={330} y={180} s={0.72} c="#2FA36B" /><Tree x={1130} y={238} s={0.9} /><Tree x={1370} y={170} s={1.05} c="#2FA36B" />
      <path d="M0 290C260 210 520 240 800 280s560 30 800-30v300H0Z" fill="#2FA36B" />
      <Tree x={700} y={290} s={1.05} c="#177548" />
      <g transform="translate(870 300) scale(1.25)">
        <rect x="26" y="-134" width="18" height="40" fill="#C9503A" />
        <rect x="-54" y="-86" width="108" height="100" fill="#FFF6E6" />
        <path d="M-70-82 0-140 70-82Z" fill="#FF7A59" />
        <rect x="-34" y="-64" width="30" height="32" rx="4" fill="#8FD3FF" />
        <path d="M-19-64v32M-34-48h30" stroke="#fff" strokeWidth="3" />
        <path d="M12 14v-52a14 14 0 0 1 28 0v52Z" fill="#5B4BDB" />
      </g>
      <path d="M0 360C300 300 620 350 900 350s500 0 700-40v240H0Z" fill="#1F6B4A" />
      {[90, 210, 400, 520, 640, 1040, 1180, 1290, 1420, 1530].map((x, i) => (
        <g key={x} transform={`translate(${x} ${322 + ((i * 37) % 22)})`} className="flower">
          <path d="M0 34V8" stroke="#134D34" strokeWidth="4" />
          {[0, 72, 144, 216, 288].map(a => <ellipse key={a} transform={`rotate(${a})`} cy="-9" rx="6" ry="9" fill={['#fff', '#FF93A6', '#CBBEFF'][i % 3]} />)}
          <circle r="5.5" fill="#FFC42E" />
        </g>
      ))}
    </svg>
  );
}
