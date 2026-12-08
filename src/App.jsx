import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { PreferenceControls, usePreferences } from "./context/Preferences";

const credential =
  "https://learn.microsoft.com/en-us/users/fabincaldernvindas-2114/credentials/1200d2dd30e35363";
const linkedin = "https://www.linkedin.com/in/fabian-calderon-dev/";
const email = "mailto:fabcavi2@hotmail.com";
const Arrow = () => <span aria-hidden="true">↗</span>;

export default function App() {
  const { language } = usePreferences();
  const es = language === "es";
  const text = (en, spanish) => (es ? spanish : en);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const location = useLocation();
  const nav = [
    ["work", text("Selected work", "Proyectos")],
    ["experience", text("Experience", "Experiencia")],
    ["about", text("About", "Sobre mí")],
    ["contact", text("Contact", "Contacto")],
  ];
  useEffect(() => {
    const id = location.hash.slice(1);
    if (id)
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView(),
      );
  }, [location]);
  useEffect(() => {
    const close = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("fabcavi2@hotmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = email;
    }
  }
  const projects = [
    {
      id: "01",
      category: text(
        "PUBLIC SECTOR · CIVIL AVIATION",
        "SECTOR PÚBLICO · AVIACIÓN CIVIL",
      ),
      title: text(
        "Billing & flight operations",
        "Facturación y datos de vuelos",
      ),
      client: "CETAC / DGAC",
      description: text(
        "A billing and flight data system for Costa Rican civil aviation.",
        "Sistema de facturación y datos de vuelos para la aviación civil de Costa Rica.",
      ),
      contribution: text(
        "Developed the system with .NET 5, Entity Framework, MVC, and jQuery at Easy Management.",
        "Desarrollé el sistema con .NET 5, Entity Framework, MVC y jQuery en Easy Management.",
      ),
      stack: ["C# / .NET", "Entity Framework", "SQL Server"],
      link: "https://cetacfacturacion.dgac.go.cr/",
      label: text("Visit platform", "Visitar plataforma"),
      type: "aviation",
    },
    {
      id: "02",
      category: text("PUBLIC SECTOR · JUSTICE", "SECTOR PÚBLICO · JUSTICIA"),
      title: text(
        "Digital judicial services",
        "Servicios judiciales digitales",
      ),
      client: text("Judiciary of Costa Rica", "Poder Judicial de Costa Rica"),
      description: text(
        "Backend and frontend contributions to Costa Rican Judiciary projects.",
        "Contribuciones de backend y frontend en proyectos del Poder Judicial de Costa Rica.",
      ),
      contribution: text(
        "Delivered backend APIs and frontend functionality while working at Easy Management.",
        "Desarrollé API backend y funcionalidades frontend como parte de mi trabajo en Easy Management.",
      ),
      stack: ["Angular", ".NET", "REST APIs"],
      link: "https://pjenlinea.poder-judicial.go.cr/GestionEnLinea/inicio",
      label: text("Visit platform", "Visitar plataforma"),
      type: "justice",
    },
    {
      id: "03",
      category: text(
        "ENTERPRISE · INTERNAL TOOLS",
        "EMPRESARIAL · HERRAMIENTAS INTERNAS",
      ),
      title: text(
        "A connected ticketing system",
        "Un sistema de tiquetes conectado",
      ),
      client: "PRIDES",
      description: text(
        "A ticketing application connecting a web interface, real-time data, and backend services.",
        "Aplicación de tiquetes que integra una interfaz web, datos en tiempo real y servicios backend.",
      ),
      contribution: text(
        "Designed and implemented the system using Angular, Firebase, and .NET REST APIs.",
        "Diseñé e implementé el sistema utilizando Angular, Firebase y API REST en .NET.",
      ),
      stack: ["Angular", "Firebase", ".NET REST APIs"],
      type: "ticketing",
    },
  ];
  const experience = [
    {
      company: "PRIDES",
      dates: text("Feb 2024 — Present", "Feb 2024 — Actualidad"),
      role: text("Software Developer", "Desarrollador de software"),
      summary: text(
        "Modernizing enterprise software and connecting legacy systems with modern services.",
        "Modernización de software empresarial e integración de sistemas heredados con servicios modernos.",
      ),
      points: [
        text(
          "Maintain and modernize applications with C#, .NET 8, SQL Server, MVC, and WebForms.",
          "Mantenimiento y modernización de aplicaciones con C#, .NET 8, SQL Server, MVC y WebForms.",
        ),
        text(
          "Build centralized user management and access-control integrations.",
          "Desarrollo de gestión centralizada de usuarios e integraciones de control de acceso.",
        ),
        text(
          "Designed and implemented a ticketing system with Angular, Firebase, and .NET.",
          "Diseño e implementación de un sistema de tiquetes con Angular, Firebase y .NET.",
        ),
      ],
    },
    {
      company: "CRUX Consultores",
      dates: "May 2023 — Feb 2024",
      role: text("Software Developer", "Desarrollador de software"),
      summary: text(
        "Backend automation, service orchestration, and application integrations.",
        "Automatización backend, orquestación de servicios e integración de aplicaciones.",
      ),
      points: [
        text(
          "Built .NET 6 Worker Services for background processing and workflow automation.",
          "Desarrollo de Worker Services en .NET 6 para procesamiento en segundo plano y automatización.",
        ),
        text(
          "Integrated REST APIs, digital signatures, SMS, email, and authentication methods.",
          "Integración de API REST, firmas digitales, SMS, correo y métodos de autenticación.",
        ),
        text(
          "Implemented unit tests and validation; worked with React, Next.js, SQL Server, and Azure.",
          "Implementación de pruebas unitarias y validación; trabajo con React, Next.js, SQL Server y Azure.",
        ),
      ],
    },
    {
      company: "Easy Management",
      dates: "Mar 2021 — May 2023",
      role: text("Full Stack Developer", "Desarrollador Full Stack"),
      summary: text(
        "Web applications for enterprise customers and Costa Rican public institutions.",
        "Aplicaciones web para empresas e instituciones públicas costarricenses.",
      ),
      points: [
        text(
          "Developed the CETAC billing and flight data system.",
          "Desarrollo del sistema de facturación y datos de vuelos para CETAC.",
        ),
        text(
          "Contributed backend APIs and frontend functionality to Judiciary projects.",
          "Desarrollo de API backend y funcionalidades frontend para proyectos del Poder Judicial.",
        ),
        text(
          "Modernized ERP modules with .NET 5–6, WebForms, MVC, and reusable frontend components.",
          "Modernización de módulos ERP con .NET 5–6, WebForms, MVC y componentes frontend reutilizables.",
        ),
      ],
    },
  ];
  return (
    <>
      <a href="#main" className="skipLink">
        {text("Skip to content", "Saltar al contenido")}
      </a>
      <header className="siteHeader">
        <div className="headerInner">
          <a
            href="/#"
            className="wordmark"
            aria-label={text(
              "Fabián Calderón, home",
              "Fabián Calderón, inicio",
            )}
          >
            fc<span>.</span>
          </a>
          <nav
            id="navigation"
            className={menuOpen ? "navigation isOpen" : "navigation"}
            aria-label={text("Main navigation", "Navegación principal")}
          >
            {nav.map(([id, label]) => (
              <a key={id} href={`/#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="headerActions">
            <PreferenceControls />
            <button
              className="menuToggle"
              aria-controls="navigation"
              aria-expanded={menuOpen}
              aria-label={text("Menu", "Menú")}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "×" : "☰"}
            </button>
          </div>
        </div>
      </header>
      <main id="main">
        <section className="hero wrap" aria-labelledby="heroTitle">
          <div className="heroCopy">
            <p className="eyebrow">
              <span className="statusDot" />
              {text(
                "FULL STACK SOFTWARE DEVELOPER",
                "DESARROLLADOR DE SOFTWARE FULL STACK",
              )}
            </p>
            <h1 id="heroTitle">
              Fabián
              <br />
              Calderón<span className="accent">.</span>
            </h1>
            <p className="heroStatement">
              {text(
                "Making complex systems",
                "Transformando sistemas complejos",
              )}
              <br />
              <span>{text("work better.", "en mejores soluciones.")}</span>
            </p>
            <p className="heroDescription">
              {text(
                "I build and modernize enterprise applications with .NET, Azure, and modern web technologies. Based in Costa Rica.",
                "Desarrollo y modernizo aplicaciones empresariales con .NET, Azure y tecnologías web modernas. Desde Costa Rica.",
              )}
            </p>
            <div className="heroActions">
              <a className="button primary" href="/#work">
                {text("Explore my work", "Conoce mi trabajo")} <Arrow />
              </a>
              <a
                className="textLink"
                href="/files/FabianCV.pdf"
                download="Fabian_Calderon_CV_ATS.pdf"
              >
                {text("Download CV", "Descargar CV")}{" "}
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <aside
            className="heroPanel"
            aria-label={text("Professional focus", "Enfoque profesional")}
          >
            <div className="panelTop">
              <span>{text("THE WAY I WORK", "MI FORMA DE TRABAJAR")}</span>
              <span aria-hidden="true">↗</span>
            </div>
            <div className="systemDiagram" aria-hidden="true">
              <div className="diagramOrbit orbitOne" />
              <div className="diagramOrbit orbitTwo" />
              <div className="diagramAxis" />
              <div className="coreNode">
                .NET<span>+ Azure</span>
              </div>
              <span className="satellite satOne">API</span>
              <span className="satellite satTwo">UI</span>
              <span className="satellite satThree">DATA</span>
            </div>
            <p className="panelStatement">
              {text("From the interface", "De la interfaz")}
              <br />
              {text("to the infrastructure.", "a la infraestructura.")}
            </p>
            <div className="panelBottom">
              <span>C# / .NET / AZURE</span>
              <span>CR · UTC−6</span>
            </div>
          </aside>
        </section>
        <div className="proofStrip wrap">
          <div>
            <strong>5+</strong>
            <span>
              {text("years building software", "años desarrollando software")}
            </span>
          </div>
          <div>
            <strong>Full stack</strong>
            <span>
              {text("enterprise & public sector", "empresas y sector público")}
            </span>
          </div>
          <a href={credential} target="_blank" rel="noopener noreferrer">
            <strong>
              Microsoft Certified <Arrow />
            </strong>
            <span>Azure AI Cloud Developer Associate</span>
          </a>
        </div>
        <section className="section wrap" id="work" aria-labelledby="workTitle">
          <div className="sectionHeading">
            <div>
              <p className="eyebrow">
                01 / {text("SELECTED WORK", "PROYECTOS DESTACADOS")}
              </p>
              <h2 id="workTitle">
                {text(
                  "Built for the real world.",
                  "Software para el mundo real.",
                )}
              </h2>
            </div>
            <p>
              {text(
                "A selection of projects I contributed to through my professional roles.",
                "Una selección de proyectos en los que he contribuido desde mis roles profesionales.",
              )}
            </p>
          </div>
          <div className="projectGrid">
            {projects.map((project) => (
              <article
                key={project.id}
                className={`projectCard ${project.type}`}
              >
                <div className="projectCover" aria-hidden="true">
                  <span className="projectNumber">/{project.id}</span>
                  <div className="projectGlyph">
                    {project.type === "aviation"
                      ? "↗"
                      : project.type === "justice"
                        ? "§"
                        : "⌘"}
                  </div>
                  <span className="projectClient">{project.client}</span>
                  <div className="coverLines" />
                </div>
                <div className="projectBody">
                  <p className="eyebrow">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="contribution">
                    <span>{text("MY CONTRIBUTION", "MI CONTRIBUCIÓN")}</span>
                    <p>{project.contribution}</p>
                  </div>
                  <ul
                    className="tags"
                    aria-label={text("Technologies", "Tecnologías")}
                  >
                    {project.stack.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  {project.link ? (
                    <a
                      className="textLink projectLink"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.label} <Arrow />
                    </a>
                  ) : (
                    <p className="privateNote">
                      {text(
                        "Internal project · No public demo",
                        "Proyecto interno · Sin demo pública",
                      )}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
          <p className="sectionNote">
            {text(
              "These projects were developed in a team and company context. Public links lead to the institutions’ platforms.",
              "Estos proyectos se desarrollaron en un contexto de equipo y empresa. Los enlaces públicos llevan a las plataformas de las instituciones.",
            )}
          </p>
        </section>
        <section
          className="experienceSection"
          id="experience"
          aria-labelledby="experienceTitle"
        >
          <div className="wrap section experienceLayout">
            <div className="experienceIntro">
              <p className="eyebrow">
                02 / {text("EXPERIENCE", "EXPERIENCIA")}
              </p>
              <h2 id="experienceTitle">
                {text("A foundation", "Experiencia que")}
                <br />
                {text("in delivery.", "se convierte en soluciones.")}
              </h2>
              <p>
                {text(
                  "From public-sector applications to enterprise modernization, I work across the full software lifecycle.",
                  "Desde aplicaciones del sector público hasta modernización empresarial, trabajo a lo largo del ciclo de vida del software.",
                )}
              </p>
              <a
                className="textLink"
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                {text("More on LinkedIn", "Más en LinkedIn")} <Arrow />
              </a>
            </div>
            <div className="timeline">
              {experience.map((job, i) => (
                <article className="job" key={job.company}>
                  <div className="jobMeta">
                    <span>{job.dates}</span>
                    {i === 0 && (
                      <span className="currentLabel">
                        {text("CURRENT", "ACTUAL")}
                      </span>
                    )}
                  </div>
                  <h3>{job.company}</h3>
                  <p className="jobRole">{job.role}</p>
                  <p>{job.summary}</p>
                  <ul>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section
          className="section wrap"
          id="about"
          aria-labelledby="aboutTitle"
        >
          <div className="sectionHeading">
            <div>
              <p className="eyebrow">
                03 / {text("ABOUT & EXPERTISE", "PERFIL Y ESPECIALIDADES")}
              </p>
              <h2 id="aboutTitle">
                {text("Practical engineering.", "Ingeniería con propósito.")}
              </h2>
            </div>
            <p>
              {text(
                "A systems engineering background. A focus on useful, maintainable software.",
                "Formación en Ingeniería de Sistemas. Enfoque en software útil y mantenible.",
              )}
            </p>
          </div>
          <div className="aboutGrid">
            <div className="aboutCopy">
              <p className="largeText">
                {text(
                  "I’m a full stack developer who enjoys connecting the pieces: people, processes, and software.",
                  "Soy desarrollador Full Stack y disfruto conectar las piezas: personas, procesos y software.",
                )}
              </p>
              <p>
                {text(
                  "My work combines backend services, web interfaces, authentication, and integrations. I’m especially interested in modernizing existing systems and making everyday workflows simpler.",
                  "Mi trabajo combina servicios backend, interfaces web, autenticación e integraciones. Me interesa especialmente modernizar sistemas existentes y simplificar los flujos de trabajo cotidianos.",
                )}
              </p>
              <p>
                {text(
                  "I approach development through requirements analysis, reusable components, and unit testing, with attention to authentication, access control, and maintainability.",
                  "Trabajo con análisis de requisitos, componentes reutilizables y pruebas unitarias, prestando atención a la autenticación, el control de acceso y la mantenibilidad.",
                )}
              </p>
              <div className="education">
                <p className="eyebrow">
                  {text("EDUCATION", "FORMACIÓN ACADÉMICA")}
                </p>
                <strong>
                  {text("Systems Engineering", "Ingeniería de Sistemas")}
                </strong>
                <p>Universidad Internacional San Isidro Labrador · 2020</p>
                <strong>
                  {text(
                    "Teaching, Systems Engineering emphasis",
                    "Enseñanza con énfasis en Ingeniería de Sistemas",
                  )}
                </strong>
                <p>Universidad Castro Carazo · 2021</p>
              </div>
            </div>
            <div className="expertiseList">
              {[
                [
                  text("Backend & integration", "Backend e integración"),
                  "C# · .NET 5–8 · REST APIs · Worker Services · EF Core · Dapper",
                ],
                [
                  text("Web interfaces", "Interfaces web"),
                  "Angular · React · Next.js · JavaScript · MVC · WebForms",
                ],
                [
                  text("Cloud & delivery", "Nube y entrega"),
                  "Azure App Service · Virtual Machines · Azure DevOps · Git · CI/CD",
                ],
                [
                  text("Data & engineering", "Datos e ingeniería"),
                  text(
                    "SQL Server · Firebase · SSRS · Unit testing · Authentication · Scrum",
                    "SQL Server · Firebase · SSRS · Pruebas unitarias · Autenticación · Scrum",
                  ),
                ],
              ].map(([title, tools], i) => (
                <div className="expertiseRow" key={title}>
                  <span className="rowNumber">0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{tools}</p>
                  </div>
                </div>
              ))}
              <a
                className="certification"
                href={credential}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="msMark" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div>
                  <span className="eyebrow">MICROSOFT CERTIFIED</span>
                  <h3>Azure AI Cloud Developer Associate</h3>
                  <p>AI-200 · Nov 2026 — Nov 2027</p>
                  <span className="textLink">
                    {text("Verify credential", "Verificar certificación")}{" "}
                    <Arrow />
                  </span>
                </div>
              </a>
              <p className="scrumNote">
                Scrum Fundamentals Certified (SFC) · VMEdu · Mar 2023
              </p>
            </div>
          </div>
        </section>
        <section
          className="contactSection"
          id="contact"
          aria-labelledby="contactTitle"
        >
          <div className="wrap contactInner">
            <p className="eyebrow">
              04 / {text("LET’S CONNECT", "CONVERSEMOS")}
            </p>
            <h2 id="contactTitle">
              {text("Good software starts", "El buen software empieza")}
              <br />
              {text("with a conversation.", "con una conversación.")}
              <span className="accent">↗</span>
            </h2>
            <div className="contactBottom">
              <p>
                {text(
                  "Have a project, an opportunity, or a technical challenge in mind? I’d like to hear about it.",
                  "¿Tienes un proyecto, una oportunidad o un reto técnico en mente? Me gustaría conocerlo.",
                )}
              </p>
              <div className="contactActions">
                <a className="emailLink" href={email}>
                  fabcavi2@hotmail.com <Arrow />
                </a>
                <button className="copyButton" onClick={copyEmail}>
                  {copied
                    ? text("Copied!", "¡Copiado!")
                    : text("Copy email", "Copiar correo")}
                </button>
                <span className="srOnly" role="status">
                  {copied ? text("Email address copied", "Correo copiado") : ""}
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap siteFooter">
        <a className="footerName" href="/#">
          Fabián Calderón Vindas<span>© {new Date().getFullYear()}</span>
        </a>
        <span className="footerLocation">Costa Rica · UTC−6</span>
        <div>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <Arrow />
          </a>
          <a href="/files/FabianCV.pdf" download="Fabian_Calderon_CV_ATS.pdf">
            {text("Download CV", "Descargar CV")} ↓
          </a>
        </div>
      </footer>
    </>
  );
}
