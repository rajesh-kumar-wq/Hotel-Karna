import './Location.css'

function Location() {
  return (
    <section className="location" id="location">
      <div className="location__inner">
        <div className="location__info">
          <p className="location__eyebrow">Visit Us</p>
          <h2>Find Hotel Karna</h2>

          <ul className="location__list">
            <li>
              <strong>Address</strong>
              <span>opp. to RMTC Bus Stop, Amaravathi Nagar, Melachokkanathapuram, Tamil Nadu 625513</span>
            </li>
            <li>
              <strong>Hours</strong>
              <span>6:30 AM – 11:30 PM, Open all days</span>
            </li>
            <li>
              <strong>Phone</strong>
              <span>+91 99420 62227</span>
            </li>
          </ul>

          <div className="location__actions">
            <a
              href="https://maps.app.goo.gl/Gjd63mqLgM8s96Nr7"
              target="_blank"
              rel="noreferrer"
              className="location__btn location__btn--primary"
            >
              Get Directions
            </a>
            <a
              href="https://wa.me/9109942062227"
              target="_blank"
              rel="noreferrer"
              className="location__btn location__btn--ghost"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>

        <div className="location__map">
          <iframe
            title="Hotel Karna Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3796.135520695076!2d77.34605677487144!3d10.004156290101488!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b070d36b638f103%3A0xd947b0f5f428c754!2sHotel%20karna%20Non%20veg%2F%20Veg!5e1!3m2!1sen!2sin!4v1783580749335!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}

export default Location
