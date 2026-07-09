import './About.css'

const stats = [
  { value: '25+', label: 'Years Serving' },
  { value: '40+', label: 'Signature Dishes' },
  { value: '1000s', label: 'Happy Regulars' },
]

function About() {
  return (
    <section className="about" id="about">
      <div className="about__inner">
        <div className="about__photo">
          <div className="about__photo-frame">
            <img
              src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=800&auto=format&fit=crop"
              alt="Cook preparing food at Hotel Karna kitchen"
            />
          </div>
        </div>

        <div className="about__text">
          <p className="about__eyebrow">Our Story</p>
          <h2>Same Stove, Same Spirit, Since Day One</h2>
          <p>
            Hotel Karna started as a small roadside stall and grew into the neighbourhood's
            trusted stop for honest, home-style cooking. The recipes haven't changed —
            hand-ground masalas, slow-cooked gravies, and a kitchen that opens before sunrise.
          </p>
          <p>
            Whether you're here for a quick tiffin or a full non-veg spread, every plate is
            made the way it always was — no shortcuts, no compromise.
          </p>

          <div className="about__stats">
            {stats.map((s) => (
              <div key={s.label} className="about__stat">
                <span className="about__stat-value">{s.value}</span>
                <span className="about__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
