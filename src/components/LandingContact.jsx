
import InterestForm from "./InterestForm";

function LandingContact({ formEmail }) {
  return (
    <section className="landing-contact" id="contacto">
      <div className="landing-contact__container">
        <InterestForm
          formEmail={formEmail}
          variant="landing"
        />
      </div>
    </section>
  );
}

export default LandingContact;
