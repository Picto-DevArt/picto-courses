function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__container">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <a href="#inicio" className="site-footer__logo">
              <div className="site-footer__logo">
                <img
                  src="/png/LogoFooter.png"
                  alt="Picto Multimedia"
                  onError={(e) =>
                    console.log("Error cargando logo:", e.currentTarget.src)
                  }
                  onLoad={() => console.log("Logo cargado correctamente")}
                />
              </div>
            </a>

            <p>
              Diseño, creatividad y tecnología para transformar ideas en
              experiencias digitales.
            </p>
          </div>

          <div className="site-footer__column">
            <h3>Explora</h3>
            <a href="#inicio">Inicio</a>
            <a href="#cursos">Nuestros cursos</a>
            <a href="#contacto">Contacto</a>
          </div>

          <div className="site-footer__column">
            <h3>Conecta</h3>

            <a
              href="https://www.instagram.com/pictomultimedia/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram ↗
            </a>

            <a
              href="https://wa.link/jdcera"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp ↗
            </a>

            <span className="site-footer__pending">
              Facebook · Próximamente
            </span>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {new Date().getFullYear()} Picto Multimedia. Todos los derechos
            reservados.
          </p>
          <span>Creatividad que conecta ideas.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
