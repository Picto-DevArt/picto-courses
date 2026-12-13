
import { useState } from "react";

function SlideCarousel({ slides = [], courseTitle }) {
  const [activeSlide, setActiveSlide] = useState(0);

  const total = slides.length;

  function goTo(index) {
    setActiveSlide(Math.max(0, Math.min(index, total - 1)));
  }

  return (
    <div className="presentation">
      <div className="presentation__header">
        <h3>Presentación del curso</h3>
        <span>
          {total ? activeSlide + 1 : 0} / {total}
        </span>
      </div>

      <div className="slides-viewport">
        {total > 0 ? (
          <div
            className="slides-track"
            style={{
              transform: `translate3d(-${activeSlide * 100}%, 0, 0)`,
            }}
          >
            {slides.map((src, index) => (
              <div className="slide" key={`${src}-${index}`}>
                <img
                  src={src}
                  alt={`${courseTitle} - diapositiva ${index + 1}`}
                  loading={index === 0 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="slide slide--empty">
            No hay diapositivas disponibles para este curso.
          </div>
        )}
      </div>

      {total > 0 && (
        <div className="slides-controls">
          <button
            type="button"
            className="slide-arrow"
            aria-label="Diapositiva anterior"
            disabled={activeSlide === 0}
            onClick={() => goTo(activeSlide - 1)}
          >
            ‹
          </button>

          <div className="slide-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`slide-dot ${
                  activeSlide === index ? "is-active" : ""
                }`}
                aria-label={`Ir a diapositiva ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
                onClick={() => goTo(index)}
              />
            ))}
          </div>

          <button
            type="button"
            className="slide-arrow"
            aria-label="Siguiente diapositiva"
            disabled={activeSlide === total - 1}
            onClick={() => goTo(activeSlide + 1)}
          >
            ›
          </button>
        </div>
      )}
    </div>
  );
}

export default SlideCarousel;
