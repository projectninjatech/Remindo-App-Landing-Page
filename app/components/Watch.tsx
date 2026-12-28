import type { ReactNode } from 'react';
import { Remi } from './Remi';

const ROUND = 2 * Math.PI * 42;

function Case({ label, className, children }: { label: string; className: string; children: ReactNode }) {
  return (
    <div className={`watch ${className}`} role="img" aria-label={label}>
      <div className="watch-case" aria-hidden="true">
        <div className="watch-screen">{children}</div>
      </div>
    </div>
  );
}

/** Design preview of the Apple Watch app. It is not released, so the page says "Coming soon". */
export function Watches() {
  return (
    <div className="watches">
      <Case className="watch-today" label="Design preview: today’s progress on Apple Watch, 2 of 6 done, next up Send the report at 2:00 PM">
        <p className="watch-top"><b>Today</b><span>10:20</span></p>
        <div className="watch-ring">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" />
            <circle cx="50" cy="50" r="42" className="watch-done" strokeDasharray={ROUND} strokeDashoffset={(ROUND * 4) / 6} />
          </svg>
          <strong>2/6</strong>
        </div>
        <p className="watch-next"><b>Send the report</b><span>2:00 PM</span></p>
      </Case>
      <Case className="watch-alert" label="Design preview: a water reminder on Apple Watch with Done and Snooze">
        <Remi look="water" />
        <p className="watch-next"><b>Time for water</b><span>Take a few sips</span></p>
        <span className="watch-button watch-yes">Done</span>
        <span className="watch-button">Snooze</span>
      </Case>
    </div>
  );
}
