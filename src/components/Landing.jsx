import "../css/landing.css";
import main from "../assets/LandImg.png";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <section className="landing">
      <div className="left">
        <div className="caption1">
          <hr />
          <h4>WE ARE AL-IKHLAS JUBO FOUNDATION</h4>
        </div>

        <div className="titles">
          <div className="caption2">
            <p>
              A <span>non-political</span>, economic, and service-oriented{" "}
              <span>organization</span> by D.N.A.H.S SSC Batch 2016
            </p>
          </div>

          <div className="caption3">
            <p>
              We work together to support people, serve the community, and build
              positive social and economic change through collective effort.
            </p>
          </div>

          <div className="btns">
            <button
              onClick={() => navigate("/about")}
              type="button"
              className="btn btn-outline-info"
            >
              Know More
            </button>

            <button
              type="button"
              className="btn btn-success"
              onClick={() => navigate("/donate")}
            >
              DONATE
            </button>
          </div>
        </div>
      </div>

      <div className="right">
        <img
          src={main}
          alt="Al-Ikhlas Jubo Foundation community work"
          className="landing-image"
        />
      </div>
    </section>
  );
}
