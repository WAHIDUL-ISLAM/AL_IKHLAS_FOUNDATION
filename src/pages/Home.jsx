import Navbar from "../components/Navbar";
import "../css/home.css";
import Initiatives from "../components/Initiatives";
import Footer from "../components/Footer";
import ContactForm from "../components/ContactForm";
import Landing from "../components/Landing";
import Funds from "../components/Funds";
import BackToTop from "../components/BackToTop";

export default function Home() {
  return (
    <>
      <Navbar />

      <div className="hero-container">
        <div className="hero-overlay">
          <div className="typewriter">
            <h2>ACTION, SERVICE, HOPE FOR HUMANITY...</h2>
          </div>
        </div>
      </div>

      <Landing />
      <Initiatives />
      <Funds />
      <ContactForm />
      <Footer />
      <BackToTop />
    </>
  );
}
