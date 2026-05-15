import { useEffect, useRef, useState } from "react";
import "../css/funds.css";

function Counter({ target, start, prefix = "", suffix = "", duration = 2200 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime = null;
    let animationFrame;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;

      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 4);

      setCount(Math.floor(easeOut * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [start, target, duration]);

  return (
    <h3 className="facts-number">
      <span>{prefix}</span>
      <span className="facts-count">{count.toLocaleString()}</span>
      <span>{suffix}</span>
    </h3>
  );
}

export default function Funds() {
  const sectionRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.55,
        rootMargin: "0px 0px -120px 0px",
      },
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const facts = [
    {
      target: 150,
      suffix: "+",
      title: "Countries",
      icon: (
        <svg viewBox="0 0 512 512">
          <path d="M256 48C141.1 48 48 141.1 48 256s93.1 208 208 208 208-93.1 208-208S370.9 48 256 48zm0 384c-35.7 0-68.8-10.7-96.5-29.1 16.1-8.9 36.7-14.9 60.2-17.5 8.2-.9 14.3-7.9 14.3-16.2v-22.8c0-8.9-5.3-16.9-13.5-20.3-28.7-11.8-48.5-40.2-48.5-73.1 0-43.6 35.4-79 79-79s79 35.4 79 79c0 32.9-19.8 61.3-48.5 73.1-8.2 3.4-13.5 11.4-13.5 20.3v22.8c0 8.3 6.1 15.3 14.3 16.2 23.5 2.6 44.1 8.6 60.2 17.5C324.8 421.3 291.7 432 256 432z" />
        </svg>
      ),
    },
    {
      target: 400,
      suffix: "+",
      title: "Volunteers",
      icon: (
        <svg viewBox="0 0 640 512">
          <path d="M96 128a64 64 0 1 1 128 0A64 64 0 1 1 96 128zm320 0a64 64 0 1 1 128 0 64 64 0 1 1-128 0zM320 160a80 80 0 1 1 0 160 80 80 0 1 1 0-160zM0 416c0-53 43-96 96-96h64c17.7 0 34.2 4.8 48.4 13.2C164.1 352.2 128 396.2 128 448v32H32c-17.7 0-32-14.3-32-32v-32zm512-96h32c53 0 96 43 96 96v32c0 17.7-14.3 32-32 32h-96v-32c0-51.8-36.1-95.8-80.4-114.8C445.8 324.8 462.3 320 480 320h32zM176 448c0-61.9 50.1-112 112-112h64c61.9 0 112 50.1 112 112v32H176v-32z" />
        </svg>
      ),
    },
    {
      target: 10000,
      prefix: "$",
      suffix: "+",
      title: "Our Goal",
      icon: (
        <svg viewBox="0 0 512 512">
          <path d="M320 96H192L144.6 24.9C137.5 14.2 145.1 0 157.9 0h196.2c12.8 0 20.4 14.2 13.3 24.9L320 96zM192 128h128c57.2 36.5 192 122.8 192 288 0 53-43 96-96 96H96c-53 0-96-43-96-96 0-165.2 134.8-251.5 192-288zm64 72c-13.3 0-24 10.7-24 24v10.7c-24.1 6.7-44 24.6-44 54.1 0 35.9 29.7 50.1 55.7 58.1l6.3 1.9c25.1 7.6 34 11.8 34 24.2 0 11.7-11.4 20-28.4 20-18.6 0-35.5-6.5-49.4-12.2-12.3-5.1-26.3.8-31.4 13.1s.8 26.3 13.1 31.4c11.8 4.9 27.8 10.7 44.1 13.5V448c0 13.3 10.7 24 24 24s24-10.7 24-24v-10.8c26.4-6.8 52-25.1 52-64.2 0-39.3-31.5-53.4-61.7-62.5l-6.4-1.9c-22.1-6.6-27.9-10.4-27.9-20.1 0-9.4 8.2-16.5 24.3-16.5 14.2 0 27.8 3.8 38.3 7.8 12.4 4.7 26.2-1.5 30.9-13.9s-1.5-26.2-13.9-30.9c-9.7-3.7-22.1-7.5-35.8-9.5V224c0-13.3-10.7-24-24-24z" />
        </svg>
      ),
    },
    {
      target: 5000,
      prefix: "$",
      suffix: "+",
      title: "Raised",
      icon: (
        <svg viewBox="0 0 576 512">
          <path d="M312 24v10.5c6.4 1.2 12.6 2.7 18.2 4.2 12.8 3.4 20.4 16.6 17 29.4s-16.6 20.4-29.4 17c-10.9-2.9-21.1-4.9-30.2-5-15.9-.2-23.6 5.1-23.6 10.2 0 5.4 7.3 9 31.6 16.4l.9.3c34.8 10.5 63 24.2 63.4 57.1.3 22.5-11.4 38.9-26.7 48.5-6.7 4.1-13.9 7-21.3 8.8V232c0 13.3-10.7 24-24 24s-24-10.7-24-24v-11.4c-13.3-3.2-25.1-7.8-34.1-10.8-12.6-4.2-19.4-17.8-15.2-30.4s17.8-19.4 30.4-15.2c17.3 5.8 29.2 11.3 41.6 11.8 16.5.6 25.1-4.8 25.1-11.1 0-5.1-5.2-8.5-34.7-17.4l-1.9-.6c-31.7-9.5-59-23.3-59.2-56.2-.1-22.9 12.9-38.6 27.7-47.4 6.4-3.8 13.3-6.4 20.2-8.2V24c0-13.3 10.7-24 24-24s24 10.7 24 24zM568.2 336.3c13.1 17.8 9.3 42.8-8.5 55.9L433.1 485.5C409.7 502.7 381.5 512 352.4 512H32c-17.7 0-32-14.3-32-32v-64c0-17.7 14.3-32 32-32h36.8l44.9-36c22.7-18.2 50.9-28 80-28H352c17.7 0 32 14.3 32 32s-14.3 32-32 32h-80c-8.8 0-16 7.2-16 16s7.2 16 16 16h120.6l119.7-88.2c17.8-13.1 42.8-9.3 55.9 8.5z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="funds" ref={sectionRef}>
      <div className="funds-overlay"></div>

      <div className="container">
        <div className="funds-header">
          <span>Our Impact</span>
          <h2>Numbers That Reflect Our Mission</h2>
        </div>

        <div className="row funds-row">
          {facts.map((fact, index) => (
            <div className="col-lg-3 col-md-6" key={index}>
              <div className="facts-item">
                <div className="facts-icon">{fact.icon}</div>

                <div className="facts-text">
                  <Counter
                    target={fact.target}
                    prefix={fact.prefix || ""}
                    suffix={fact.suffix || ""}
                    start={startCount}
                  />
                  <p>{fact.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
