import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";

import sudhaar from "../assets/Initiatives/Sudhaar.png";
import gyaan from "../assets/Initiatives/Gyaan.png";
import nirmaan from "../assets/Initiatives/Nirmaan.png";
import gogreen from "../assets/Initiatives/Go-Green.png";
import muskaan from "../assets/Initiatives/Muskaan.png";

import "../css/initiatives.css";

export default function Initiatives() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "center",
      loop: true,
      skipSnaps: false,
    },
    [
      Autoplay({
        delay: 3000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
  );

  const slides = [
    {
      image: sudhaar,
      alt: "Sudhaar initiative",
      link: "https://swd.vit.edu/flagship/rr/rr.html",
    },
    {
      image: gyaan,
      alt: "Gyaan initiative",
      link: "https://swd.vit.edu/flagship/utkrash/utkarsh.html",
    },
    {
      image: nirmaan,
      alt: "Nirmaan initiative",
      link: "https://youtu.be/9xoo9GvsK5o?list=TLGGZyE3b9VU8G8yNDAyMjAyNA",
    },
    {
      image: gogreen,
      alt: "Go Green initiative",
      link: "https://youtu.be/eifgT3ustW0?list=TLGGYDK2KB_YQJMyNDAyMjAyNA",
    },
    {
      image: muskaan,
      alt: "Muskaan initiative",
      link: "https://swd.vit.edu/flagship/blood-d/blood.html",
    },
  ];

  function scrollPrev() {
    emblaApi?.scrollPrev();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <section className="Initiatives">
      <div className="title">
        <h1>
          <span>OUR</span> INITIATIVES
        </h1>
      </div>

      <div className="initiative-carousel">
        <div className="initiative-viewport" ref={emblaRef}>
          <div className="initiative-container">
            {slides.map((slide, index) => (
              <div className="initiative-slide" key={index}>
                <a
                  href={slide.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="initiative-card"
                >
                  <img src={slide.image} alt={slide.alt} />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="initiative-arrows">
          <button
            type="button"
            onClick={scrollPrev}
            className="initiative-arrow"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={scrollNext}
            className="initiative-arrow"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
