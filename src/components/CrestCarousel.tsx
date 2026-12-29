import { PLATFORM_BY_ID } from '../lib/platforms'
import { useCrestRotation } from '../hooks/useCrestRotation'

export function CrestCarousel() {
  const { index, crest, selectIndex, advance, order } = useCrestRotation()
  const active = PLATFORM_BY_ID[crest]
  const left = PLATFORM_BY_ID[order[(index + order.length - 1) % order.length]]
  const right = PLATFORM_BY_ID[order[(index + 1) % order.length]]

  return (
    <div className="crest-stage">
      <img className="crest-side crest-side-left" src={left.logo} alt="" aria-hidden="true" />
      <button type="button" className="crest-hero" onClick={advance} aria-label={`Show next GameFix shield. Current: ${active.title}`}>
        {order.map((id, crestIndex) => (
          <img
            key={id}
            src={PLATFORM_BY_ID[id].logo}
            alt={PLATFORM_BY_ID[id].title}
            className={crestIndex === index ? 'crest-hero-image is-active' : 'crest-hero-image'}
          />
        ))}
      </button>
      <img className="crest-side crest-side-right" src={right.logo} alt="" aria-hidden="true" />
      <div className="crest-dots" role="tablist" aria-label="GameFix shields">
        {order.map((id, crestIndex) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={crestIndex === index}
            className={crestIndex === index ? 'crest-dot is-active' : 'crest-dot'}
            onClick={() => selectIndex(crestIndex)}
            aria-label={PLATFORM_BY_ID[id].title}
          />
        ))}
      </div>
      <p className="crest-caption">Auto-rotates every 10s • 4 GameFix Shields</p>
      <p className="crest-order">Bets → Esports → Games → Gifts</p>
    </div>
  )
}
