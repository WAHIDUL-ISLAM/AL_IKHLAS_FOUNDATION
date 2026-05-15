import { Link } from "react-router-dom";
import "../css/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-3 col-md-6">
            <div className="footer-contact">
              <h2>Contact Us</h2>

              <a
                href="https://maps.app.goo.gl/HQg6gMPpAJ445cda6"
                target="_blank"
                rel="noopener noreferrer"
              >
                <p>
                  <i className="fa fa-map-marker-alt"></i>Your Foundation
                  Location
                </p>
              </a>

              <a href="tel:+8801609815310">
                <p>
                  <i className="fa fa-phone"></i>+8801609-815310
                </p>
              </a>

              <a href="mailto:contact.aijf2016@gmail.com">
                <p>
                  <i className="fa fa-envelope"></i>contact.aijf2016@gmail.com
                </p>
              </a>

              <div className="footer-social">
                <a className="btn btn-custom" href="#" aria-label="X Twitter">
                  <i className="fab fa-x-twitter"></i>
                </a>

                <a
                  className="btn btn-custom"
                  href="https://www.facebook.com/share/14e6BXYQTU8/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>

                <a className="btn btn-custom" href="#" aria-label="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>

                <a className="btn btn-custom" href="#" aria-label="YouTube">
                  <i className="fab fa-youtube"></i>
                </a>

                <a className="btn btn-custom" href="#" aria-label="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="footer-link">
              <h2>Popular Links</h2>
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/event">Popular Causes</Link>
              <Link to="/event">Upcoming Events</Link>
              <Link to="/">Latest Blog</Link>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="footer-link">
              <h2>Useful Links</h2>
              <Link to="/">Terms of Use</Link>
              <Link to="/">Privacy Policy</Link>
              <Link to="/">Cookies</Link>
              <Link to="/contact">Help</Link>
              <Link to="/contact">FAQs</Link>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="footer-newsletter">
              <h2>Newsletter</h2>

              <form name="NewsLetter">
                <input
                  type="email"
                  name="subscribe"
                  className="form-control"
                  placeholder="Email goes here"
                  autoComplete="email"
                  required
                />

                <button type="submit" className="btn btn-custom">
                  Submit
                </button>

                <h6>Don&apos;t worry, we don&apos;t spam!</h6>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="container copyright">
        <div className="row">
          <div className="col-md-6">
            <p>
              &copy; <Link to="/">AL-IKHLAS JUBO FOUNDATION</Link> | 2026, All
              Rights Reserved.
            </p>
          </div>

          <div className="col-md-6">
            <p>
              Designed By{" "}
              <a
                href="https://github.com/WAHIDUL-ISLAM"
                target="_blank"
                rel="noopener noreferrer"
              >
                WAHIDUL ISLAM ZIAD
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
