
import { useEffect, useRef, useState } from "react";
import CourseCard from "./CourseCard";

function CourseCarousel({ courses, onOpenCourse }) {
  const trackRef = useRef(null);

  const [currentIndex, setCurrentIndex] = useState(1);
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(true);

  const dragRef = useRef({
    active: false,
    startX: 0,
    currentX: 0,
  });

  function goTo(index) {
    const track = trackRef.current;

    if (!track || !courses.length) return;

    const nextIndex = Math.max(
      0,
      Math.min(index, courses.length - 1)
    );

    setCurrentIndex(nextIndex);

    const card = track.children[0];

    if (!card) return;

    const styles = window.getComputedStyle(track);

    const gap = parseFloat(styles.gap) || 0;
    const paddingLeft = parseFloat(styles.paddingLeft) || 0;

    const cardWidth = card.getBoundingClientRect().width;
    const step = cardWidth + gap;

    const viewportCenter = window.innerWidth / 2;

    const cardCenter =
      paddingLeft +
      cardWidth / 2 +
      nextIndex * step;

    const targetX = viewportCenter - cardCenter;

    track.style.transform =
      `translate3d(${targetX}px, 0, 0)`;
  }

  function handlePointerDown(event) {
    if (event.target.closest("button")) return;

    // La interacción manual desactiva el autoplay
    setAutoPlayEnabled(false);

    dragRef.current = {
      active: true,
      startX: event.clientX,
      currentX: event.clientX,
    };

    trackRef.current.classList.add("is-dragging");

    trackRef.current.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event) {
    const drag = dragRef.current;

    if (!drag.active) return;

    drag.currentX = event.clientX;

    const delta = drag.currentX - drag.startX;

    const track = trackRef.current;
    const card = track.children[0];

    if (!card) return;

    const styles = window.getComputedStyle(track);

    const gap = parseFloat(styles.gap) || 0;
    const paddingLeft = parseFloat(styles.paddingLeft) || 0;

    const cardWidth = card.getBoundingClientRect().width;
    const step = cardWidth + gap;

    const cardCenter =
      paddingLeft +
      cardWidth / 2 +
      currentIndex * step;

    const targetX =
      window.innerWidth / 2 - cardCenter + delta;

    track.style.transform =
      `translate3d(${targetX}px, 0, 0)`;
  }

  function handlePointerUp() {
    const drag = dragRef.current;

    if (!drag.active) return;

    const delta = drag.currentX - drag.startX;

    dragRef.current.active = false;

    trackRef.current.classList.remove("is-dragging");

    if (Math.abs(delta) > 55) {
      if (delta < 0) {
        goTo((currentIndex + 1) % courses.length);
      } else {
        goTo(
          (currentIndex - 1 + courses.length) % courses.length
        );
      }
    } else {
      goTo(currentIndex);
    }
  }

  // Posicionamiento y adaptación al tamaño de pantalla
  useEffect(() => {
    goTo(currentIndex);

    const handleResize = () => goTo(currentIndex);

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [currentIndex, courses.length]);

  // AUTOPLAY: avanza cada 5 segundos
  useEffect(() => {
    if (!autoPlayEnabled || courses.length <= 1) return;

    const timer = window.setTimeout(() => {
      setCurrentIndex((previousIndex) => {
        return (previousIndex + 1) % courses.length;
      });
    }, 5000);

    return () => window.clearTimeout(timer);
  }, [currentIndex, autoPlayEnabled, courses.length]);

  return (
    <section
      className="carousel-section"
      aria-label="Cursos destacados"
    >
      <div className="carousel-mask">
        <div
          className="carousel-track"
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onClickCapture={() => setAutoPlayEnabled(false)}
        >
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onOpen={onOpenCourse}
            />
          ))}
        </div>
      </div>

      <div className="section-cta">
        <a className="cta" href="#contacto">
          CTA
        </a>
      </div>
    </section>
  );
}

export default CourseCarousel;
