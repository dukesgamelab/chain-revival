import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

type Availability = 'checking' | 'ready' | 'offline' | 'error'

export function Play() {
  const [availability, setAvailability] = useState<Availability>('checking')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const timeout = AbortSignal.timeout(8_000)
    fetch('/api/browser-game', {
      signal: AbortSignal.any([controller.signal, timeout]),
      cache: 'no-store',
      credentials: 'omit',
    }).then(async response => {
      if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
        throw new Error('No game status')
      }
      const body: unknown = await response.json()
      if (typeof body !== 'object' || body === null || !('ready' in body) || typeof body.ready !== 'boolean') {
        throw new Error('Invalid game status')
      }
      if (!controller.signal.aborted) setAvailability(body.ready ? 'ready' : 'offline')
    }).catch(() => {
      if (!controller.signal.aborted) setAvailability('error')
    })
    return () => controller.abort()
  }, [attempt])

  function retry() {
    setAvailability('checking')
    setAttempt(n => n + 1)
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-16 sm:py-24">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-olive-300">Browser beta</p>
      <h1 className="mt-3 font-display text-5xl uppercase text-cream sm:text-7xl">Play in Browser</h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
        Play Chain Revival on a computer, phone, or tablet, no install required. Use your existing account
        for public multiplayer and saved results, or pick Play as Guest for Survival, 1v1 vs AI,
        and invite-only Farm Fight.
      </p>
      <p className="mt-3 max-w-xl text-sm text-mist">
        The first load downloads the game’s assets. On a phone, turn it sideways and use the touch toolbar.
      </p>

      <div className="mt-8 rounded-lg border border-cream/15 bg-black/20 p-5 sm:p-7">
        <p className="text-sm text-mist" role="status" aria-live="polite">
          {availability === 'checking' && 'Checking if the browser build is online…'}
          {availability === 'ready' && 'Browser build ready.'}
          {availability === 'offline' && 'The browser beta is not available on this server yet.'}
          {availability === 'error' && 'Could not reach the game server. Check your connection and try again.'}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          {availability === 'ready' && <a href="/game/" className="btn-signal">Launch Game</a>}
          {(availability === 'offline' || availability === 'error') && (
            <button type="button" onClick={retry} className="btn-line">Check Again</button>
          )}
          <Link to="/download" className="btn-line">Windows Download</Link>
          <Link to="/how-to-play" className="text-sm text-cream underline underline-offset-4">How to Play</Link>
        </div>
      </div>
    </section>
  )
}
