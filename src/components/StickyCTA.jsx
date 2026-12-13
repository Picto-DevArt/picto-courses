
import { useEffect, useState } from "react";

function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    function handleScroll() {
      const currentScrollY = window.scrollY;
      const difference = currentScrollY - lastScrollY;

      if (currentScrollY < 80) {
        setVisible(false);
      } else if (difference > 5) {
        // Desplazamiento hacia abajo
        setVisible(true);
      } else if (difference < -5) {
        // Desplazamiento hacia arriba
        setVisible(false);
      }

      lastScrollY = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`sticky-cta ${visible ? "is-visible" : ""}`}
      aria-hidden={!visible}
    >
      <a className="cta cta--small" href="#contacto" tabIndex={visible ? 0 : -1}>
        CTA
      </a>
    </div>
  );
}

export default StickyCTA;
