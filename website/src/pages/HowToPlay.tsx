import { Link } from 'react-router-dom'
import { FieldGuideLayout, GuideSection } from '../components/FieldGuideLayout'
import { VIDEO_TITLE, YOUTUBE_URL } from '../lib/brand'

const camera = [
  ['WASD or arrow keys', 'Pan the map'],
  ['Mouse wheel', 'Zoom'],
  ['Right-drag or middle-drag', 'Pan with the mouse'],
  ['Q or E', 'Rotate the view'],
  ['Center', 'Return to your fireteam'],
]

const orders = [
  ['Run To / Crawl To', 'Select a tile to move to'],
  ['Fire at', 'Select an enemy or tile to fire at'],
  ['Face…', 'Turn toward a tile or enemy without firing'],
  ['Down / Up', 'Go prone or stand'],
  ['Grenade', 'Select a nearby tile'],
  ['Fire at Will / Hold Fire', 'Enable or stop automatic fire'],
  ['Right-click', 'Cancel targeting for Fire at, Face, or Grenade'],
]

export function HowToPlay() {
  return (
    <FieldGuideLayout
      eyebrow="Field guide"
      title="How to Play"
      intro="You command a small fireteam in real time. Use cover and sight lines to move your soldiers into position, then hold the objective or survive the next wave."
    >
      <GuideSection title="Start a match">
        <dl className="divide-y divide-cream/10 border-y border-cream/15">
          <Mode name="Tutorial">Learn how to select your soldiers, move, and give orders.</Mode>
          <Mode name="Single Player">Set up a local match, with AI-controlled slots for practice against the computer.</Mode>
          <Mode name="Survival Mode: 1 v All">Hold Farm Fight offline as enemy fireteams arrive. The difficulty setting changes how often new squads deploy.</Mode>
          <Mode name="Survival - Online (Preview)">Play one private wave on the server. For difficulty settings and recurring waves, pick offline Survival instead.</Mode>
          <Mode name="1v1 vs AI - Online">When available in your build, choose this for a private, server-run match against one AI opponent rather than waiting for another player.</Mode>
          <Mode name="Multiplayer">Sign in and choose a room from the multiplayer browser to host or join a human match. Check <Link className="underline underline-offset-4 hover:text-cream" to="/live-games">Live Games</Link> for rooms with open seats.</Mode>
        </dl>
      </GuideSection>

      <GuideSection title="Move the camera">
        <ControlList rows={camera} />
      </GuideSection>

      <GuideSection title="Give orders">
        <p>Click a soldier’s row in the bottom bar to select that soldier. Use the top row to issue orders to the whole fireteam. Click an order, then a tile or target when the order asks for one.</p>
        <ControlList rows={orders} />
        <p>Watch the ammo shown on each soldier’s row. Use <strong>Down</strong> and <strong>Crawl To</strong> when crossing a dangerous position. <strong>Retreat</strong> ends the match and concedes the field.</p>
      </GuideSection>

      <GuideSection title="See it in action">
        <div className="grid gap-4 sm:grid-cols-[1fr_2fr]">
          <figure className="overflow-hidden border border-cream/15 bg-black/20">
            <img src="/guides/main-menu.jpg" alt="Chain Revival main menu with Single Player, Survival, Tutorial, and Multiplayer buttons" width={380} height={500} className="block h-auto w-full" loading="lazy" />
            <figcaption className="px-4 py-3 text-sm">Main menu in a development build. Online test options may be named differently or not appear in older builds.</figcaption>
          </figure>
          <figure className="overflow-hidden border border-cream/15 bg-black/20">
            <img src="/guides/tutorial-orders.jpg" alt="Basic Training on Farm Fight, with the fireteam command rows at the bottom" width={1280} height={720} className="block h-auto w-full" loading="lazy" />
            <figcaption className="px-4 py-3 text-sm">Basic Training: the top order row reads All, followed by one row per soldier.</figcaption>
          </figure>
        </div>
        <p><a className="underline underline-offset-4 hover:text-cream" href={YOUTUBE_URL}>Watch {VIDEO_TITLE}</a> for a match from an earlier alpha.</p>
      </GuideSection>
      <div className="flex flex-wrap gap-3">
        <Link className="btn-signal" to="/download">Download the beta</Link>
        <Link className="btn-line" to="/live-games">Find a game</Link>
      </div>
    </FieldGuideLayout>
  )
}

function Mode({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[15rem_1fr] sm:gap-4">
      <dt className="font-semibold text-cream">{name}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function ControlList({ rows }: { rows: string[][] }) {
  return (
    <dl className="divide-y divide-cream/10 border-y border-cream/15">
      {rows.map(([key, behavior]) => <Mode key={key} name={key}>{behavior}</Mode>)}
    </dl>
  )
}
