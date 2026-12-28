import {
  AlarmClock, Armchair, Bed, BookOpen, Briefcase, Cake, Check, Droplets, Dumbbell, Eye, Footprints, Heart, Leaf, Lock, Music,
  Pill, Receipt, ShoppingCart, Sparkles, StretchHorizontal, UtensilsCrossed,
} from 'lucide-react';
import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { Duo } from './components/Duo';
import { EyeBreak } from './components/EyeBreak';
import { Footer } from './components/Footer';
import { Motion } from './components/Motion';
import { Nav } from './components/Nav';
import { Alert, Phone } from './components/Phone';
import { Remi, type Look } from './components/Remi';
import { Cloud, Hill, Moon, NightGround, Stars } from './components/Scenery';
import { StoreBadge } from './components/StoreBadge';
import { Village } from './components/Village';
import { Watches } from './components/Watch';
import { Words } from './components/Words';
import { APP_ID, SITE, STORE } from './site';

function Scene({ id, time, minutes, title, text, look, children }: {
  id: string; time: string; minutes: number; title: string; text: string; look: Look; children: ReactNode;
}) {
  return (
    <section className={`scene scene-${id}`} data-minutes={minutes}>
      <Cloud className="c1" />
      <Cloud className="c2" />
      <div className="scene-in">
        <div className="scene-text" data-in="">
          <p className="time">{time}</p>
          <h2><Words text={title} /></h2>
          <p>{text}</p>
        </div>
        <div className="scene-art" data-in="">
          {children}
          <div className="perch">
            <Remi look={look} />
            <Cloud />
          </div>
        </div>
      </div>
    </section>
  );
}

const HEALTH = [
  { icon: Droplets, name: 'Water', color: '#6FC2FF' },
  { icon: UtensilsCrossed, name: 'Meals', color: '#FFA070' },
  { icon: Eye, name: 'Eye breaks', color: '#C3B0FF' },
  { icon: Footprints, name: 'Stand up', color: '#6BE0AE' },
  { icon: Armchair, name: 'Posture', color: '#FF9CC9' },
  { icon: StretchHorizontal, name: 'Stretch', color: '#FFCF70' },
  { icon: AlarmClock, name: 'Hourly chime', color: '#A9C8FA' },
];
const TASKS = [
  { icon: Pill, name: 'Medicine' }, { icon: Leaf, name: 'Vitamins' }, { icon: Cake, name: 'Birthdays' }, { icon: Receipt, name: 'Bills' },
  { icon: Sparkles, name: 'Habits' }, { icon: Briefcase, name: 'Work' }, { icon: BookOpen, name: 'Study' }, { icon: Dumbbell, name: 'Workouts' },
  { icon: Bed, name: 'Night routine' }, { icon: ShoppingCart, name: 'Shopping' }, { icon: Music, name: 'Music' }, { icon: Heart, name: 'Personal' },
];

const QUESTIONS = [
  ['Is Remindo free?', 'Yes. The free version has 10 active reminders, one health reminder and 3 color themes, for as long as you like.'],
  ['What does Premium cost?', 'You can buy Lifetime once, or pay weekly or yearly. The app shows the exact price in your currency before you buy anything.'],
  ['Do I need an account?', 'No. Open the app and add your first reminder. There is nothing to sign up for.'],
  ['Where are my reminders saved?', 'Only on your device. We can’t see them, and they are not copied to our servers. If you delete the app, they are deleted too.'],
  ['Does it work without internet?', 'Yes. Reminders are planned on your device, so they ring in airplane mode. You need a connection only to buy or restore Premium and to load announcements.'],
  ['Which devices does it run on?', 'iPhone and iPad with iOS or iPadOS 15.1 or later. The layout also adapts to iPhone Duo, folded and unfolded. An Apple Watch app is coming soon.'],
];

const LD = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Remindo',
  operatingSystem: 'iOS 15.1 or later',
  applicationCategory: 'ProductivityApplication',
  url: SITE,
  installUrl: STORE,
  identifier: APP_ID,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      <Nav withClock />
      <main>
        <section className="hero" data-minutes={420}>
          <div className="sun" aria-hidden="true" />
          <Cloud className="c1" />
          <Cloud className="c2" />
          <Cloud className="c3" />
          <div className="hero-in">
            <div className="hero-text">
              <h1><Words text={'You live your day. Remi remembers\u00a0it.'} /></h1>
              <p>Remindo is a cheerful reminder app for tasks, medicine, meals, water and small breaks. It’s free to start, with no account.</p>
              <StoreBadge />
            </div>
            <div className="hero-art">
              <Phone screen="today" alt="The Today page in Remindo, with a progress ring, a water tracker and a list of reminders" first />
              <Alert className="a1" title="Take vitamins 🌿" text="8 days in a row. Keep it going!" />
              <Alert className="a2" title="Time for water 💧" text="Take a few sips and keep going." />
              <div className="perch">
                <Remi look="wave" />
                <Cloud />
              </div>
            </div>
          </div>
        </section>

        <Scene id="meals" time="8:00 AM" minutes={480} title="You forgot breakfast. I&nbsp;didn’t." look="chef"
          text="Reminders for breakfast, lunch, snack and dinner, at the times you eat. Skip any meal you don’t need.">
          <Phone screen="meals" alt="Meal reminders with a time for breakfast, lunch, snack and dinner" />
          <Alert title="Breakfast 🍽️" text="Time to eat. Enjoy your meal!" />
        </Scene>

        <Duo />

        <Scene id="eyes" time="11:20 AM" minutes={680} title="Your eyes need a coffee break&nbsp;too." look="water"
          text="Every 20 minutes, look 20 feet away for 20 seconds. Remindo tells you when, then counts it down. Try one now.">
          <Phone><EyeBreak /></Phone>
        </Scene>

        <Scene id="posture" time="3:00 PM" minutes={900} title="Sit up straight. Yes,&nbsp;you." look="sporty"
          text="Small nudges to fix your posture, stand up or stretch. You choose the hours, so they stop when your workday does.">
          <Phone screen="posture" alt="The Health page with posture, stand up and stretch reminders" />
          <Alert title="Posture check 🪑" text="Shoulders back, feet flat, chin level." />
        </Scene>

        <Scene id="birthday" time="6:00 PM" minutes={1080} title="Mom’s birthday? Already on&nbsp;it." look="party"
          text="Set a reminder once, or repeat it daily, on chosen days, monthly or yearly. Good for birthdays, rent and everything between.">
          <Phone screen="birthday" alt="A yearly birthday reminder being edited" />
        </Scene>

        <Scene id="streaks" time="8:30 PM" minutes={1230} title="8 days in a row. Who even are&nbsp;you?" look="medal"
          text="Tick things off and watch your week fill up. Streaks show the habits that are starting to stick.">
          <Phone screen="streaks" alt="A weekly chart with finished reminders, the best streak and breaks taken" />
        </Scene>

        <section className="scene scene-night" data-minutes={1320}>
          <Stars />
          <Moon />
          <div className="scene-in">
            <div className="scene-text" data-in="">
              <p className="time">10:00 PM</p>
              <h2><Words text={'Go to sleep. I’ve got\u00a0tomorrow.'} /></h2>
              <p>Everything for the next day is lined up and ready to ring, even if you never open the app.</p>
            </div>
            <div className="scene-art" data-in="">
              <Phone screen="night" alt="Tomorrow’s reminders in dark mode" />
              <div className="perch">
                <Remi look="sleepy" />
                <Cloud />
              </div>
            </div>
          </div>
          <NightGround />
        </section>

        <section className="list" id="reminders">
          <h2>What Remi can remember</h2>
          <div className="list-cols">
            <div>
              <h3>Looking after yourself</h3>
              <ul className="health" data-in="">
                {HEALTH.map(({ icon: Icon, name, color }, i) => (
                  <li key={name} style={{ color, '--i': i } as CSSProperties}><Icon size={26} aria-hidden="true" /><span>{name}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Everything else</h3>
              <ul className="tasks" data-in="">
                {TASKS.map(({ icon: Icon, name }, i) => (
                  <li key={name} style={{ '--i': i } as CSSProperties}><Icon size={18} aria-hidden="true" />{name}</li>
                ))}
              </ul>
              <p>Set up to 6 times a day for each reminder. Tap “Done” or “Snooze” right on the alert.</p>
            </div>
          </div>
        </section>

        <section className="dawn" id="premium">
          <Hill className="flip" />
          <div className="wrap">
            <div className="intro rise" data-in="">
              <h2>Free is enough to start</h2>
              <p>No ads in either version. Get Premium when you want everything running at once.</p>
            </div>
            <div className="plans" data-in="">
              <div className="plan">
                <h3>Free</h3>
                <ul>
                  <li><Check aria-hidden="true" />10 active reminders</li>
                  <li><Check aria-hidden="true" />1 health reminder at a time</li>
                  <li><Check aria-hidden="true" />3 color themes</li>
                  <li><Check aria-hidden="true" />Repeats, streaks and snooze</li>
                </ul>
              </div>
              <div className="plan premium">
                <h3>Premium</h3>
                <ul>
                  <li><Check aria-hidden="true" />Unlimited reminders</li>
                  <li><Check aria-hidden="true" />All 7 health reminders together</li>
                  <li><Check aria-hidden="true" />Every color theme</li>
                  <li><Check aria-hidden="true" />Pay once for Lifetime, or weekly or yearly</li>
                </ul>
                <Remi look="party" />
              </div>
            </div>

            <div className="private rise" data-in="">
              <Lock size={40} strokeWidth={2.2} aria-hidden="true" />
              <h2>Your reminders stay with&nbsp;you</h2>
              <p>They are saved on your device, not on our servers. There is no account, no ads and no tracking. <a href="/privacy-policy">Read the privacy policy</a></p>
            </div>

            <div className="screens rise" data-in="">
              <div className="ipad">
                <Image src="/screens/ipad.webp" alt="Remindo on iPad, with today’s progress beside the list of reminders" width={1400} height={1017} sizes="(max-width: 900px) 92vw, 620px" />
              </div>
              <div>
                <h2>Fits the screen you&nbsp;have</h2>
                <p>Made for iPhone, iPad and iPhone Duo, in light and dark mode.</p>
                <p>In English, Spanish, Portuguese, French, German, Vietnamese, Indonesian, Korean and Polish.</p>
              </div>
            </div>

            <div className="wrist rise" data-in="">
              <div>
                <p className="soon">Coming soon</p>
                <h2>Remi on your&nbsp;wrist</h2>
                <p>Remindo for Apple Watch. See what’s next, and tap Done or Snooze without taking out your phone.</p>
                <p className="fine">Design preview. The finished app may look different.</p>
              </div>
              <Watches />
            </div>

            <div className="questions rise" id="questions" data-in="">
              <h2>Good questions</h2>
              <div>
                {QUESTIONS.map(([q, a]) => (
                  <details key={q}>
                    <summary>{q}</summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="morning" data-minutes={1860}>
          <div className="sunrise" aria-hidden="true" />
          <Cloud className="c1" />
          <Cloud className="c2" />
          <Remi look="wave" />
          <h2>See you at breakfast?</h2>
          <p>Set your first reminder tonight. Remi will be up early.</p>
          <StoreBadge />
          <Village />
        </section>
      </main>
      <Footer />
      <Motion />
    </>
  );
}
