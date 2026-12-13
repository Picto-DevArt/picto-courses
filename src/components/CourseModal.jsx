
import { useEffect, useRef } from "react";

import SlideCarousel from "./SlideCarousel";
import InterestForm from "./InterestForm";

function CourseModal({ course, formEmail, onClose }) {
  const dialogRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;

    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      document.body.style.overflow = previousOverflow;

      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }

      previousFocus?.focus?.();
    };
  }, [onClose]);

  const hasVideo = Boolean(course.video);

  return (
    <div className="course-modal">
      <div
        className="course-modal__backdrop"
        onClick={onClose}
      />

      <section
        className="course-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalCourseTitle"
        tabIndex={-1}
        ref={dialogRef}
      >
        <button
          className="course-modal__close"
          type="button"
          aria-label="Cerrar ventana"
          onClick={onClose}
        >
          ×
        </button>

        <div className="course-modal__scroll">
          <div className="course-modal__media">
            {hasVideo ? (
              <video
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                src={course.video}
              >
                Tu navegador no puede reproducir este video.
              </video>
            ) : (
              <div className="video-placeholder">
                <span>Video de presentación</span>
                <small>
                  Próximamente estará disponible el video de este curso.
                </small>
              </div>
            )}
          </div>

          <div className="course-modal__intro">
            <span className="eyebrow">
              CURSO {course.number}
            </span>

            <h2 id="modalCourseTitle">
              {course.title}
            </h2>

            <p>{course.description}</p>
          </div>

          <SlideCarousel
            slides={course.slides}
            courseTitle={course.title}
          />

          <InterestForm
            courseTitle={course.title}
            formEmail={formEmail}
          />

          <div className="course-modal__checkout">
            <p>¿Ya estás decidido?</p>

            <a
              className="cta checkout-button"
              href={course.checkoutUrl || "#"}
              onClick={(event) => {
                if (!course.checkoutUrl) {
                  event.preventDefault();
                }
              }}
            >
              Inscribirse al curso
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CourseModal;