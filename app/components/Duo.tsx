import Image from 'next/image';

const Open = ({ alt = '' }: { alt?: string }) => (
  <Image src="/screens/duo-open.webp" alt={alt} width={1770} height={1274} sizes="(max-width: 960px) 100vw, 880px" />
);

/**
 * iPhone Duo, opening as the page scrolls. The outside screen is the back of the left half,
 * so the left half swings over the hinge like the cover of a book.
 */
export function Duo() {
  return (
    <div className="duo-scene" data-minutes={620}>
      <div className="duo-stage">
        <div className="duo-text">
          <p className="time">10:20 AM</p>
          <h2><span className="duo-small">Small in your pocket.</span> <span className="duo-big">Big when you open&nbsp;it.</span></h2>
          <p>On iPhone Duo, one column becomes two as you unfold&nbsp;it.</p>
        </div>
        <div className="duo-room">
          <div className="duo">
            <div className="duo-half duo-right"><Open alt="Remindo on an open iPhone Duo, with today’s progress on the left and the list of reminders on the right" /></div>
            <div className="duo-spine" />
            <div className="duo-cover">
              <div className="duo-half duo-left"><Open /></div>
              <div className="duo-half duo-front">
                <Image src="/screens/duo-folded.webp" alt="Remindo on a folded iPhone Duo, in one column" width={888} height={1274} sizes="(max-width: 960px) 60vw, 440px" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
