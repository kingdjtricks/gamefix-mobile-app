import { Link } from 'react-router-dom'
import { PLATFORMS } from '../lib/platforms'
import { useAppState } from '../state/AppState'

export function HomeHubScreen() {
  const { session } = useAppState()

  return (
    <main className="hub-screen">
      <p className="eyebrow">Welcome back</p>
      <h1>One GameFix ID • synced across all 4 platforms</h1>
      <p className="hub-user">{session?.displayName}</p>

      <div className="hub-grid">
        {PLATFORMS.map((platform) => (
          <Link key={platform.id} to={`/${platform.id}`} className="hub-card">
            <img src={platform.logo} alt="" />
            <strong>{platform.title}</strong>
            <span>{platform.blurb}</span>
            <em>{platform.domain}</em>
          </Link>
        ))}
      </div>

      <section className="tonight">
        <div className="tonight-head">
          <h2>Tonight on GameFix</h2>
          <Link to="/bets">See all</Link>
        </div>
        <div className="tonight-pills">
          <span className="is-active">SLATE PREVIEW</span>
          <span>NBA</span>
          <span>TOURNAMENT</span>
          <span>Esports</span>
        </div>
        <div className="tonight-cards">
          <article>
            <strong>Sample Matchup • NBA</strong>
            <span>Consensus ML • Off 84 / Def 80</span>
          </article>
          <article>
            <strong>Sample Cup • Bracket</strong>
            <span>Squad lobby • XP rewards</span>
          </article>
        </div>
      </section>

      <p className="xp-banner">
        Shared XP • progress earned in any platform counts toward your VIP tier
      </p>
    </main>
  )
}
