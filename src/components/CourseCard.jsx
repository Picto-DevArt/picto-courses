
function CourseCard({ course, onOpen }) {
  return (
    <article className="card">
      <div
        className="card__image"
        style={{
          backgroundImage: `url("${course.image}")`,
        }}
        role="img"
        aria-label={course.title}
      />

      <div className="card__body">
        <div>
          <span className="card__number">
            {course.number}
          </span>

          <h2>{course.title}</h2>

          <p>{course.cardDescription}</p>
        </div>

        <button
          className="card__next"
          type="button"
          aria-label={`Ver presentación de ${course.title}`}
          onClick={() => onOpen(course)}
        >
          ›
        </button>
      </div>
    </article>
  );
}

export default CourseCard;
