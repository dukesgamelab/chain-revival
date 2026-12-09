import { Link } from 'react-router-dom'
import { FieldGuideLayout, GuideSection } from '../components/FieldGuideLayout'

export function History() {
  return (
    <FieldGuideLayout
      eyebrow="Project history"
      title="History of Chain of Command"
      intro="Chain of Command gave each player four soldiers, then asked a larger team of players to fight as one. That is the idea Chain Revival is built around."
    >
      <GuideSection title="The original game">
        <p>2AM Games built Chain of Command as an online World War II tactics game. You led a small U.S. or German fireteam, while another player could coordinate multiple teams. Capturing objectives depended on what your team did together, not just how well you managed your own four soldiers.</p>
        <p>The community archive <a className="underline underline-offset-4 hover:text-cream" href="https://www.coccentral.com/CoC/Information/">CoC Central</a> records early Founding Member tests in 1997 and a beta in 1999. The <a className="underline underline-offset-4 hover:text-cream" href="https://www.cgwmuseum.org/galleries/issues/cgw_182.pdf#page=174">2AM advertisement in the September 1999 issue of <em>Computer Gaming World</em></a> shows how the studio introduced the game at the time.</p>
      </GuideSection>

      <GuideSection title="Why bring it back?">
        <p>Chain Revival is a free, community-led game inspired by the original. It aims to bring that small-team decision-making to a new Windows build: move soldier by soldier, pay attention to cover and sight lines, and make your four-person team count.</p>
      </GuideSection>

      <div className="flex flex-wrap gap-3">
        <Link className="btn-signal" to="/download">Download the beta</Link>
        <a className="btn-line" href="https://github.com/dukesgamelab/chain-revival">View the project on GitHub</a>
      </div>
    </FieldGuideLayout>
  )
}
