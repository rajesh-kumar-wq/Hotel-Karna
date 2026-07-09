import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bulbs" aria-hidden="true">
        {Array.from({ length: 22 }).map((_, i) => (
          <span key={i} className="hero__bulb" style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
      </div>

      <div className="hero__wrap">
        <svg className="hero__chain hero__chain--left" viewBox="0 0 20 100" aria-hidden="true">
          <path d="M10 0 V100" stroke="#C68A1C" strokeWidth="2" strokeDasharray="5 6" fill="none" />
        </svg>
        <svg className="hero__chain hero__chain--right" viewBox="0 0 20 100" aria-hidden="true">
          <path d="M10 0 V100" stroke="#C68A1C" strokeWidth="2" strokeDasharray="5 6" fill="none" />
        </svg>

        <div className="hero__board">
          <span className="hero__stamp">
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="46" fill="none" stroke="#4C6B3F" strokeWidth="2" strokeDasharray="3 4" />
              <text x="50" y="40" textAnchor="middle" className="hero__stamp-text">EST.</text>
              <text x="50" y="62" textAnchor="middle" className="hero__stamp-text hero__stamp-text--big">FRESH</text>
              <text x="50" y="78" textAnchor="middle" className="hero__stamp-text">DAILY</text>
            </svg>
          </span>

          <div className="hero__steam" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <p className="hero__eyebrow">Est. Roadside Favourite</p>
          <h1 className="hero__title">
            HOTEL <span>KARNA</span>
          </h1>
          <p className="hero__tagline">Pure Veg &amp; Non-Veg Delights, Cooked Old-School</p>

          <div className="hero__badges">
            <span className="hero__badge hero__badge--veg">100% Fresh Veg</span>
            <span className="hero__badge hero__badge--nonveg">Non-Veg Specials</span>
          </div>

          <div className="hero__actions">
            <a href="#menu" className="hero__btn hero__btn--primary">
              View Menu
            </a>
            <a href="tel:+919000000000" className="hero__btn hero__btn--ghost">
              Call to Order
            </a>
          </div>

          <span className="hero__pin hero__pin--tl" aria-hidden="true" />
          <span className="hero__pin hero__pin--tr" aria-hidden="true" />
        </div>
      </div>

      <svg className="hero__scallop" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0,0 H1200 V30 C1150,55 1110,5 1060,30 C1010,55 970,5 920,30 C870,55 830,5 780,30 C730,55 690,5 640,30 C590,55 550,5 500,30 C450,55 410,5 360,30 C310,55 270,5 220,30 C170,55 130,5 80,30 C50,42 20,20 0,30 Z"
          fill="var(--paper)"
        />
      </svg>
    </section>
  )
}

export default Hero
