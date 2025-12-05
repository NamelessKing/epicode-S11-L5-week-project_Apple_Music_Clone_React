import "./Footer.css";

/**
 * Footer: sezione footer con lingua, copyright e link legali
 * Responsive per mobile e desktop
 */

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Lingua */}
        <div className="footer-language">
          <a href="#" className="language-link">
            Italia
          </a>
          <span className="language-separator">|</span>
          <a href="#" className="language-link">
            English (UK)
          </a>
        </div>

        {/* Copyright */}
        <p className="footer-copyright">
          Copyright © 2024 Apple Inc. Tutti i diritti riservati.
        </p>

        {/* Link legali */}
        <div className="footer-links">
          <a href="#" className="footer-link">
            Condizioni dei servizi internet
          </a>
          <a href="#" className="footer-link">
            Apple Music e privacy
          </a>
          <a href="#" className="footer-link">
            Avviso sui cookie
          </a>
          <a href="#" className="footer-link">
            Supporto
          </a>
          <a href="#" className="footer-link">
            Feedback
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
