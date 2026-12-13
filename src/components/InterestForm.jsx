
import { useId, useState } from "react";

function InterestForm({
  courseTitle = "Consulta general",
  formEmail,
  variant = "modal",
}) {
  const [status, setStatus] = useState({
    message: "",
    type: "",
  });

  const [sending, setSending] = useState(false);
  const formId = useId();

  const isLanding = variant === "landing";

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (!formEmail) {
      setStatus({
        message: "No hay un correo de recepción configurado.",
        type: "error",
      });
      return;
    }

    setSending(true);
    setStatus({
      message: "Enviando solicitud…",
      type: "",
    });

    const formData = new FormData(form);

    formData.append(
      "_subject",
      isLanding
        ? "Nuevo interesado desde la landing de Picto"
        : `Interés en curso: ${courseTitle}`
    );

    formData.append("_captcha", "false");
    formData.append("_template", "table");
    formData.append(
      "_replyto",
      form.querySelector('[name="email"]').value
    );

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(formEmail)}`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: formData,
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success === false) {
        throw new Error("No fue posible enviar la solicitud.");
      }

      setStatus({
        message: "¡Solicitud enviada! Pronto nos pondremos en contacto contigo.",
        type: "success",
      });

      form.reset();
    } catch (error) {
      console.error(error);

      setStatus({
        message:
          "No se pudo enviar la solicitud. Revisa tu conexión o la configuración del correo.",
        type: "error",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <div
      className={`interest-section ${
        isLanding ? "interest-section--landing" : ""
      }`}
    >
      <div className="interest-section__copy">
        <span className="eyebrow">
          {isLanding ? "HABLEMOS DE TU PRÓXIMO APRENDIZAJE" : "PREINSCRIPCIÓN"}
        </span>

        <h3>
          {isLanding
            ? "¿Quieres aprender algo nuevo?"
            : "¿Te interesa reservar un cupo?"}
        </h3>

        <p>
          {isLanding
            ? "Déjanos tus datos y recibe información sobre nuestros cursos, contenidos y próximas convocatorias."
            : "Déjanos tus datos y te contactaremos con la información del curso."}
        </p>
      </div>

      <form className="interest-form" onSubmit={handleSubmit}>
        <input type="hidden" name="curso" value={courseTitle} />

        <div className="form-field">
          <label htmlFor={`${formId}-nombre`}>Nombre completo *</label>
          <input
            id={`${formId}-nombre`}
            name="name"
            type="text"
            autoComplete="name"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor={`${formId}-correo`}>Correo electrónico *</label>
          <input
            id={`${formId}-correo`}
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor={`${formId}-telefono`}>Teléfono *</label>
          <input
            id={`${formId}-telefono`}
            name="telefono"
            type="tel"
            autoComplete="tel"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor={`${formId}-whatsapp`}>WhatsApp *</label>
          <input
            id={`${formId}-whatsapp`}
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            required
          />
        </div>

        <button
          className="cta form-submit"
          type="submit"
          disabled={sending}
        >
          {sending
            ? "Enviando..."
            : isLanding
              ? "Quiero recibir información"
              : "Enviar solicitud"}
        </button>

        <p
          className={`form-status ${
            status.type ? `is-${status.type}` : ""
          }`}
          role="status"
          aria-live="polite"
        >
          {status.message}
        </p>
      </form>
    </div>
  );
}

export default InterestForm;
