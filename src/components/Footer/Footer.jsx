import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__brand">
          Hotel <span>Karna</span>
        </p>
        <div className="footer__social">
          <a href="#" aria-label="Instagram">Instagram</a>
          <a href="#" aria-label="Facebook">Facebook</a>
          <a href="https://wa.me/919000000000" aria-label="WhatsApp">WhatsApp</a>
        </div>
        <p className="footer__copy">
          © {new Date().getFullYear()} Hotel Karna. Cooked with love, served with pride.
        </p>
      </div>
    </footer>
  )
}

export default Footer
