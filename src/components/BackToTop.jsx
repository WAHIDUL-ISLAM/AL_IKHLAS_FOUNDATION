import { useEffect, useState } from "react";
import "../css/backToTop.css";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 200);
    }

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function handleClick() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <button
      type="button"
      className={`back-to-top ${visible ? "show" : ""}`}
      onClick={handleClick}
      aria-label="Back to top"
    >
      <i className="fa fa-chevron-up"></i>
    </button>
  );
}
