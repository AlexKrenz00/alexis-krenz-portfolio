"use client";

import { useEffect, useRef } from "react";
import ProjectShowcase from "./ProjectShowcase";

const wa = `https://wa.me/541151078475?text=${encodeURIComponent("Hola Alexis, vi tu portfolio y quiero empezar un proyecto.\n\nTipo de página: \nFecha estimada: \nQué necesito que incluya: ")}`;
const waFor = (service: string) =>
  `https://wa.me/541151078475?text=${encodeURIComponent(`Hola Alexis, vi tu portfolio y quiero consultar por ${service}.`)}`;
const WhatsAppIcon = () => (
  <svg className="whatsappButtonIcon" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12.04 2a9.84 9.84 0 0 0-8.5 14.78L2 22l5.35-1.49A9.93 9.93 0 1 0 12.04 2Zm0 17.98a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.18.88.85-3.1-.2-.32a8.07 8.07 0 1 1 6.96 3.85Zm4.43-6.05c-.24-.12-1.44-.71-1.66-.79-.22-.08-.38-.12-.55.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.65-1.21-1.44-1.35-1.69-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.41.08-.16.04-.3-.02-.42-.06-.12-.54-1.31-.75-1.79-.2-.47-.4-.4-.55-.41h-.47c-.16 0-.42.06-.65.3-.22.24-.85.83-.85 2.03 0 1.19.87 2.35.99 2.51.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.15.2-.57.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28Z" />
  </svg>
);
export default function Home() {
  const mobileNavRef = useRef<HTMLDetailsElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const closeMenu = (event: PointerEvent) => {
      const menu = mobileNavRef.current;
      if (menu?.open && !menu.contains(event.target as Node)) menu.open = false;
    };
    const closeWithKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape" && mobileNavRef.current?.open) {
        mobileNavRef.current.open = false;
        mobileNavRef.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", closeMenu);
    document.addEventListener("keydown", closeWithKeyboard);

    // Aparición de elementos al hacer scroll
    const revealObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    document
      .querySelectorAll(".reveal, .stagger")
      .forEach((el) => revealObserver.observe(el));

    // Nav con fondo al bajar + barra de progreso
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      navRef.current?.classList.toggle("scrolled", window.scrollY > 20);
      navRef.current?.style.setProperty(
        "--progress",
        String(max > 0 ? window.scrollY / max : 0),
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Marca en el nav la sección visible
    const links = document.querySelectorAll<HTMLAnchorElement>(
      ".desktopNav a[href^='#']",
    );
    const sectionObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) =>
            link.classList.toggle(
              "current",
              link.getAttribute("href") === `#${entry.target.id}`,
            ),
          );
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document
      .querySelectorAll("main [id]")
      .forEach((section) => sectionObserver.observe(section));

    return () => {
      document.removeEventListener("pointerdown", closeMenu);
      document.removeEventListener("keydown", closeWithKeyboard);
      window.removeEventListener("scroll", onScroll);
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);
  const closeMobileNav = () => {
    if (mobileNavRef.current) mobileNavRef.current.open = false;
  };
  return (
    <main>
      <div className="navWrap" ref={navRef}>
      <nav className="shell navV2">
        <a className="logo" href="#inicio">
          <b>AK</b>
          <span>
            Alexis Krenz<small>Diseño & desarrollo web</small>
          </span>
        </a>
        <div className="desktopNav">
          <a href="#proyectos">Proyectos</a>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#servicios">Servicios</a>
          <a href="#preguntas">Preguntas</a>
          <a className="pill whatsappLink" href={wa}>
            Iniciar proyecto <WhatsAppIcon />
          </a>
        </div>
        <details className="mobileNav" ref={mobileNavRef}>
          <summary aria-label="Abrir menú">
            <span />
            <span />
            <span />
          </summary>
          <div>
            <a href="#proyectos" onClick={closeMobileNav}>
              Proyectos
            </a>
            <a href="#sobre-mi" onClick={closeMobileNav}>
              Sobre mí
            </a>
            <a href="#servicios" onClick={closeMobileNav}>
              Servicios
            </a>
            <a href="#preguntas" onClick={closeMobileNav}>
              Preguntas
            </a>
            <a className="whatsappLink" href={wa} onClick={closeMobileNav}>
              Iniciar proyecto <WhatsAppIcon />
            </a>
          </div>
        </details>
      </nav>
        <i className="scrollProgress" aria-hidden="true" />
      </div>
      <header className="shell heroV2" id="inicio">
        <section className="heroMessage">
          <span className="available">
            <i /> DISPONIBLE PARA NUEVOS PROYECTOS
          </span>
          <h1>
            <span>Tu idea merece</span>
            <span>una web que</span>
            <em>se sienta única.</em>
          </h1>
          <p>
            Diseño y desarrollo experiencias digitales que llaman la atención,
            cuentan tu historia y hacen que contactarte sea fácil.
          </p>
          <div className="buttons">
            <a className="primary whatsappLink" href={wa}>
              Contame tu idea <WhatsAppIcon />
            </a>
            <a className="workLink" href="#proyectos">
              Explorar proyectos <span>↓</span>
            </a>
          </div>
          <div className="heroProof">
            <span>Diseño personalizado</span>
            <span>Adaptado a celulares</span>
            <span>Contacto directo</span>
          </div>
        </section>
        <ProjectShowcase />
      </header>
      <section className="work workV2 shell" id="proyectos">
        <div className="projectsIntro reveal">
          <div>
            <span>01 / PROYECTOS</span>
            <h2>
              Trabajo real.
              <br />
              <em>Resultados visibles.</em>
            </h2>
          </div>
          <p>
            Cada proyecto nace de una necesidad distinta. Mi objetivo es
            convertirla en una experiencia clara, atractiva y fácil de usar.
          </p>
        </div>
        <div className="realProjects">
          <a
            className="realProject invitationProject reveal"
            href="https://invitacion-danna.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            <div className="projectImage">
              <img
                src="/projects/danna.webp"
                width={1200}
                height={900}
                alt="Pantalla inicial de la invitación digital de Danna"
                loading="lazy"
              />
              <span>PROYECTO PUBLICADO</span>
              <b>01</b>
            </div>
            <div className="projectDetails">
              <div>
                <small>INVITACIÓN DIGITAL · XV AÑOS</small>
                <h3>Danna</h3>
                <p>
                  Una experiencia delicada y personal que transforma la
                  invitación en parte del evento.
                </p>
                <div className="caseSummary">
                  <span>
                    <b>NECESIDAD</b>Reunir la información del evento
                  </span>
                  <span>
                    <b>SOLUCIÓN</b>Una invitación interactiva y fácil de
                    compartir
                  </span>
                </div>
                <div className="projectTags">
                  <span>Responsive</span>
                  <span>Música</span>
                  <span>Ubicación</span>
                  <span>RSVP</span>
                </div>
              </div>
              <strong>
                Explorar proyecto <i>↗</i>
              </strong>
            </div>
          </a>
          <a
            className="realProject invitationProject reveal"
            href="https://invitacion-xv-lilian-flame.vercel.app/"
            target="_blank"
            rel="noreferrer"
          >
            <div className="projectImage">
              <img
                src="/projects/lilian.webp"
                width={1200}
                height={900}
                alt="Pantalla inicial de la invitación digital de Lilian"
                loading="lazy"
              />
              <span>PROYECTO PUBLICADO</span>
              <b>02</b>
            </div>
            <div className="projectDetails">
              <div>
                <small>INVITACIÓN DIGITAL · XV AÑOS</small>
                <h3>Lilian</h3>
                <p>
                  Una ambientación nocturna e inmersiva diseñada para despertar
                  curiosidad desde el primer segundo.
                </p>
                <div className="caseSummary">
                  <span>
                    <b>NECESIDAD</b>Presentar el evento con una identidad propia
                  </span>
                  <span>
                    <b>SOLUCIÓN</b>Una experiencia visual inmersiva y mobile
                    first
                  </span>
                </div>
                <div className="projectTags">
                  <span>Animaciones</span>
                  <span>Galería</span>
                  <span>Cuenta regresiva</span>
                  <span>Mobile first</span>
                </div>
              </div>
              <strong>
                Explorar proyecto <i>↗</i>
              </strong>
            </div>
          </a>
          <a
            className="realProject medicalProject reveal"
            href="https://thompson-medical-system.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver demo publicada de Thompson Medical System"
          >
            <div className="projectImage">
              <img
                src="/projects/thompson-home.webp"
                width={1440}
                height={900}
                alt="Pantalla de bienvenida de Thompson Medical System"
                loading="lazy"
              />
              <span>DEMO PUBLICADA</span>
              <b>03</b>
            </div>
            <div className="projectDetails">
              <div>
                <small>SISTEMA WEB · GESTIÓN CLÍNICA</small>
                <h3>Thompson Medical System</h3>
                <p>
                  Prototipo web interactivo para pacientes, turnos y
                  documentación clínica, con una experiencia clara y adaptable a
                  distintos dispositivos.
                </p>
                <div className="projectTags">
                  <span>React</span>
                  <span>Vite</span>
                  <span>Bootstrap</span>
                  <span>React Router</span>
                </div>
              </div>
              <aside>
                <span>FUNCIONES DEL PROTOTIPO</span>
                <ul>
                  <li>Acceso y perfiles de pacientes</li>
                  <li>Gestión de turnos</li>
                  <li>Documentos PDF e ICS</li>
                  <li>Identificación mediante QR</li>
                </ul>
              </aside>
              <strong>
                Explorar demo interactiva <i>↗</i>
              </strong>
            </div>
          </a>
        </div>
      </section>
      <section className="proofV2">
        <div className="shell stagger">
          <div>
            <strong>3</strong>
            <span>demos publicadas</span>
          </div>
          <div>
            <strong>1</strong>
            <span>sistema web interactivo</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>diseño personalizado</span>
          </div>
          <div>
            <strong>1 a 1</strong>
            <span>comunicación directa</span>
          </div>
        </div>
      </section>
      <section className="aboutV2 shell" id="sobre-mi">
        <div className="aboutIndex reveal">
          <span>02 / SOBRE MÍ</span>
          <b>AK</b>
        </div>
        <div className="aboutCopy reveal">
          <h2>
            Diseño con intención.
            <br />
            <em>Desarrollo con criterio.</em>
          </h2>
          <p>
            Soy Alexis Krenz, desarrollador web de Argentina. Combino diseño y
            código para crear páginas claras, atractivas y fáciles de usar,
            acompañando personalmente cada proyecto desde la idea hasta su
            publicación.
          </p>
          <small className="stackLabel">CONOCIMIENTOS Y HERRAMIENTAS</small>
          <div className="techStack stagger">
            <span>HTML5</span>
            <span>CSS3</span>
            <span>JavaScript</span>
            <span>TypeScript</span>
            <span>React</span>
            <span>Vite</span>
            <span>Bootstrap</span>
            <span>Node.js</span>
            <span>Java</span>
            <span>Python</span>
            <span>Git & GitHub</span>
            <span>Responsive design</span>
          </div>
        </div>
        <aside className="reveal">
          <small>MI ENFOQUE</small>
          <strong>
            Escuchar, ordenar y convertir una necesidad real en una experiencia
            digital útil.
          </strong>
          <a className="whatsappLink" href={wa}>
            Trabajemos juntos <WhatsAppIcon />
          </a>
        </aside>
      </section>
      <section className="services servicesV2" id="servicios">
        <div className="shell">
          <div className="servicesIntro reveal">
            <div>
              <span className="servicesIndex">03 / SERVICIOS</span>
              <h2>
                No necesitás solo una web.
                <br />
                <em>Necesitás que funcione.</em>
              </h2>
            </div>
            <p>
              Diseño experiencias claras, memorables y preparadas para convertir
              una visita en una consulta real.
            </p>
          </div>
          <div className="serviceCards stagger">
            <a
              className="serviceCard serviceCardA"
              href={waFor("una invitación digital")}
              aria-label="Consultar por una invitación digital en WhatsApp"
            >
              <div className="serviceTop">
                <span>01</span>
                <i aria-hidden="true">✦</i>
              </div>
              <div>
                <small>PARA CELEBRAR</small>
                <h3>Invitaciones digitales</h3>
                <p>
                  Una experiencia especial desde el primer mensaje: música,
                  galería, ubicación, cuenta regresiva y confirmación.
                </p>
              </div>
              <footer>
                <span>XV · Bodas · Cumpleaños</span>
                <b>
                  Consultar <WhatsAppIcon />
                </b>
              </footer>
            </a>
            <a
              className="serviceCard serviceCardB"
              href={waFor("una página web para mi negocio")}
              aria-label="Consultar por una web para negocios en WhatsApp"
            >
              <div className="serviceTop">
                <span>02</span>
                <i aria-hidden="true">↗</i>
              </div>
              <div>
                <small>PARA CRECER</small>
                <h3>Webs para negocios</h3>
                <p>
                  Presentá lo que hacés de forma profesional y facilitá que tus
                  próximos clientes te encuentren y te contacten.
                </p>
              </div>
              <footer>
                <span>Landing · Catálogo · Menú</span>
                <b>
                  Consultar <WhatsAppIcon />
                </b>
              </footer>
            </a>
            <a
              className="serviceCard serviceCardC"
              href={waFor("un desarrollo web a medida")}
              aria-label="Consultar por desarrollo web a medida en WhatsApp"
            >
              <div className="serviceTop">
                <span>03</span>
                <i aria-hidden="true">⌘</i>
              </div>
              <div>
                <small>PARA RESOLVER</small>
                <h3>Desarrollo a medida</h3>
                <p>
                  Transformo una necesidad concreta en una interfaz simple, útil
                  y pensada alrededor de las personas que la usarán.
                </p>
              </div>
              <footer>
                <span>Sistemas · Interfaces · Ideas</span>
                <b>
                  Consultar <WhatsAppIcon />
                </b>
              </footer>
            </a>
          </div>
          <div className="servicesBottom reveal">
            <span>
              ¿No encontrás exactamente lo que buscás?{" "}
              <b>Todos los proyectos tienen presupuesto personalizado.</b>
            </span>
            <a className="whatsappLink" href={wa}>
              Contame tu idea <WhatsAppIcon />
            </a>
          </div>
        </div>
      </section>
      <section className="deliverablesV2 shell">
        <div className="deliverablesIntro reveal">
          <span>QUÉ RECIBÍS</span>
          <h2>
            Un proyecto cuidado
            <br />
            <em>de principio a fin.</em>
          </h2>
          <p>
            Antes de empezar definimos el alcance, los tiempos y todo lo
            necesario. Sin sorpresas ni términos complicados.
          </p>
        </div>
        <div className="deliverablesGrid stagger">
          <article>
            <b>01</b>
            <h3>Diseño personalizado</h3>
            <p>
              Una identidad visual alineada con tu idea, tu evento o tu negocio.
            </p>
          </article>
          <article>
            <b>02</b>
            <h3>Adaptación completa</h3>
            <p>Una experiencia cómoda en celulares, tablets y computadoras.</p>
          </article>
          <article>
            <b>03</b>
            <h3>Publicación y acompañamiento</h3>
            <p>
              Dejo la web online y te explico cómo compartirla y utilizarla.
            </p>
          </article>
          <article>
            <b>04</b>
            <h3>Revisión acordada</h3>
            <p>
              Una instancia para ajustar textos, imágenes y detalles antes de
              entregar.
            </p>
          </article>
        </div>
      </section>
      <section className="processV2 shell">
        <div className="processIntro reveal">
          <div>
            <span>04 / PROCESO</span>
            <h2>
              De la primera idea
              <br />
              <em>a una web lista para usar.</em>
            </h2>
          </div>
          <p>
            Un proceso simple, acompañado y sin palabras complicadas. Siempre
            sabés en qué etapa estamos y cuál es el próximo paso.
          </p>
        </div>
        <div className="processTrack stagger">
          <article>
            <div className="processNumber">
              <b>01</b>
              <i>↗</i>
            </div>
            <small>PRIMERA CHARLA</small>
            <h3>Entiendo tu idea</h3>
            <p>
              Me contás qué necesitás, para quién es y qué querés lograr. Te
              ayudo a ordenar la idea y definir lo importante.
            </p>
            <footer>
              <span>RECIBÍS</span>
              <strong>Alcance y propuesta clara</strong>
            </footer>
          </article>
          <article>
            <div className="processNumber">
              <b>02</b>
              <i>✦</i>
            </div>
            <small>DISEÑO + DESARROLLO</small>
            <h3>La hacemos visible</h3>
            <p>
              Creo una experiencia personalizada, adaptada a celulares y
              alineada con tu estilo. Vas viendo avances durante el proceso.
            </p>
            <footer>
              <span>RECIBÍS</span>
              <strong>Una web hecha para vos</strong>
            </footer>
          </article>
          <article>
            <div className="processNumber">
              <b>03</b>
              <i>✓</i>
            </div>
            <small>REVISIÓN + ENTREGA</small>
            <h3>La dejamos lista</h3>
            <p>
              Revisamos juntos cada detalle, realizo los ajustes finales y te
              acompaño para que puedas empezar a compartirla.
            </p>
            <footer>
              <span>RECIBÍS</span>
              <strong>Tu proyecto online</strong>
            </footer>
          </article>
        </div>
        <div className="processPromise reveal">
          <span>01</span>
          <p>Contacto directo conmigo</p>
          <span>02</span>
          <p>Avances claros y ordenados</p>
          <span>03</span>
          <p>Diseño adaptable a celulares</p>
        </div>
      </section>
      <section className="faqV2 shell" id="preguntas">
        <div className="faqIntro reveal">
          <span>05 / PREGUNTAS</span>
          <h2>
            Antes de empezar,
            <br />
            <em>quizás quieras saber esto.</em>
          </h2>
          <p>
            Si tu duda no aparece acá, escribime. No necesitás tener
            conocimientos técnicos para contarme tu idea.
          </p>
        </div>
        <div className="faqList stagger">
          <details>
            <summary>
              <span>01</span>¿Cuánto demora una página?<b>+</b>
            </summary>
            <p>
              Depende del alcance y de los contenidos. Una invitación o página
              sencilla puede estar lista en pocos días; un sistema a medida
              requiere más planificación. Antes de comenzar acordamos un plazo
              claro.
            </p>
          </details>
          <details>
            <summary>
              <span>02</span>¿Cómo se realizan los pagos?<b>+</b>
            </summary>
            <p>
              Definimos un presupuesto personalizado y una modalidad de pago
              antes de empezar. En proyectos grandes podemos organizar el pago
              por etapas, siempre de forma clara y acordada.
            </p>
          </details>
          <details>
            <summary>
              <span>03</span>¿Puedo pedir modificaciones?<b>+</b>
            </summary>
            <p>
              Sí. El proceso incluye una instancia de revisión para ajustar
              textos, imágenes y detalles visuales dentro del alcance acordado.
            </p>
          </details>
          <details>
            <summary>
              <span>04</span>¿Se verá bien en celulares?<b>+</b>
            </summary>
            <p>
              Sí. Cada proyecto se diseña para adaptarse a celulares, tablets y
              computadoras, priorizando una navegación clara y cómoda.
            </p>
          </details>
          <details>
            <summary>
              <span>05</span>¿Debo tener textos e imágenes preparados?<b>+</b>
            </summary>
            <p>
              No necesariamente. Podés empezar con una idea general y te ayudo a
              ordenar el contenido necesario. Si ya tenés material, lo
              incorporamos al proyecto.
            </p>
          </details>
          <details>
            <summary>
              <span>06</span>¿La publicación y el dominio están incluidos?
              <b>+</b>
            </summary>
            <p>
              La publicación se define según el proyecto. Si necesitás un
              dominio propio, te explico las opciones y cualquier costo externo
              antes de contratarlo.
            </p>
          </details>
        </div>
      </section>
      <section className="contact contactV2 shell reveal">
        <div className="contactCopy">
          <small>¿TENÉS UNA IDEA EN MENTE?</small>
          <h2>
            Tu próximo proyecto
            <br />
            <em>puede empezar hoy.</em>
          </h2>
          <p>
            Contame brevemente qué necesitás. Te respondo personalmente con los
            próximos pasos y una propuesta sin compromiso.
          </p>
          <div>
            <span>
              <i /> Respuesta directa
            </span>
            <span>Presupuesto claro</span>
            <span>Argentina · Remoto</span>
          </div>
        </div>
        <aside>
          <span>EMPECEMOS POR UNA CHARLA</span>
          <a className="contactWhatsapp whatsappLink" href={wa}>
            <b>Hablar por WhatsApp</b>
            <WhatsAppIcon />
          </a>
          <a className="contactMail" href="mailto:alexiskrenz28@gmail.com">
            <span>Prefiero escribir por email</span>
            <svg
              className="contactIcon mailIcon"
              viewBox="0 0 24 24"
              aria-label="Correo electrónico"
              role="img"
            >
              <path d="M3 5.5h18v13H3z" />
              <path d="m4 7 8 6 8-6" />
            </svg>
          </a>
          <small>
            No necesitás tener todo definido.
            <br />
            Con una idea alcanza para empezar.
          </small>
        </aside>
      </section>
      <footer className="bottom shell">
        <span>© 2026 Alexis Krenz</span>
        <span>Diseño & Desarrollo Web · Argentina</span>
        <div>
          <a href="mailto:alexiskrenz28@gmail.com">alexiskrenz28@gmail.com</a>
          <a
            href="https://github.com/AlexKrenz00"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a href="#inicio" className="toTop">
            Volver arriba ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
