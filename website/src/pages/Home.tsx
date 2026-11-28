import { Link } from 'react-router-dom'
import { DISCORD_URL, VIDEO_TITLE, YOUTUBE_URL, YOUTUBE_VIDEO_ID } from '../lib/brand'

const features = [
  {
    title: 'Tactical Combat',
    desc: 'Real-time squad-level tactics. Move, prone, face, and fire with precision. Every decision matters.',
  },
  {
    title: 'Rank & Prestige',
    desc: 'Earn Prestige Points from wins, kills, and terrain. Rise from Private to Captain through 10 military ranks.',
  },
  {
    title: 'Regiments',
    desc: 'Form or join a regiment. Build your team, assign officer ranks, and fight together for shared glory.',
  },
  {
    title: 'Competitive Play',
    desc: 'Real-time leaderboards, match history, and stats tracking. Every battle counts toward your legacy.',
  },
]

function DownloadArrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden="true">
      <path d="M8 2.5v8M4.5 7.5 8 11l3.5-3.5M3 13.5h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Home() {
  return (
    <div>
      <section className="mx-auto flex min-h-[calc(100dvh-4.5rem)] max-w-[1240px] flex-col px-6 pb-8 pt-6 lg:px-10 lg:pt-10">
        <div className="grid flex-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-cream/80">
              <span className="h-px w-8 bg-cream/55" />
              Reviving a legend.
            </p>
            <h1 className="font-display mt-5 text-[clamp(3.4rem,5.5vw,6.25rem)] leading-[0.84] text-cream">
              <span className="block">A classic</span>
              <span className="block">battlefield.</span>
              <span className="block">A new</span>
              <span className="block">beginning.</span>
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-mist">
              Chain Revival is a tactical, team-driven WWII RTS rebuilt for today’s players—and a new generation ready to take command.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link to="/download" className="btn-signal px-5 py-3.5">
                Download the beta
                <DownloadArrow />
              </Link>
              <a href={DISCORD_URL} target="_blank" rel="noreferrer" className="text-sm text-cream/80 transition-colors hover:text-cream">
                Join the Discord
              </a>
            </div>
          </div>

          <figure className="min-w-0">
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noreferrer"
              className="block border border-cream/15 bg-black shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
            >
              {YOUTUBE_VIDEO_ID ? (
                <iframe
                  className="aspect-video w-full"
                  src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`}
                  title={VIDEO_TITLE}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <img
                  src="/farm-fight-still.jpg"
                  alt={VIDEO_TITLE}
                  className="h-auto w-full"
                />
              )}
            </a>
            <figcaption className="mt-2 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.16em] text-mist">
              <span>Real gameplay footage</span>
              <span>Chain Revival</span>
            </figcaption>
          </figure>
        </div>

        <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.16em] text-mist">
          <span className="inline-flex items-center gap-2 text-cream/80">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8fbf4a]" />
            Development active.
          </span>
          <span className="normal-case tracking-normal">Built transparently with the community.</span>
        </p>
      </section>

      <section id="gameplay" className="border-t border-cream/10">
        <div className="mx-auto max-w-[1240px] px-6 py-20 lg:px-10 lg:py-28">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-mist">Gameplay</p>
          <h2 className="font-display mt-3 text-6xl leading-none text-cream sm:text-7xl">Built for tactical players.</h2>
          <div className="mt-12 grid gap-px bg-cream/10 sm:grid-cols-2">
            {features.map(feature => (
              <article key={feature.title} className="bg-field px-6 py-8">
                <h3 className="font-display text-4xl leading-none text-cream">{feature.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">{feature.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
