
import { useState, useCallback } from "react";

import StickyCTA from "./components/StickyCTA";
import Header from "./components/Header";
import CourseCarousel from "./components/CourseCarousel";
import CourseModal from "./components/CourseModal";
import Intro from "./components/Intro";
import LandingContact from "./components/LandingContact";
import Footer from "./components/Footer";

import { courses, FORM_EMAIL } from "./data/courses";

import "./App.css";

function App() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const closeModal = useCallback(() => {
    setSelectedCourse(null);
  }, []);

  return (
    <>
      <Header />

      <main>
        <div id="inicio">
          <Intro />
        </div>

        <div id="cursos">
          <CourseCarousel
            courses={courses}
            onOpenCourse={setSelectedCourse}
          />
        </div>

        <div id="contacto">
          <LandingContact formEmail={FORM_EMAIL} />
        </div>
      </main>

      <Footer />

      {selectedCourse && (
        <CourseModal
          key={selectedCourse.id}
          course={selectedCourse}
          formEmail={FORM_EMAIL}
          onClose={closeModal}
        />
      )}

      {!selectedCourse && <StickyCTA />}
    </>
  );
}

export default App;