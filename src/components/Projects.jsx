import { ExternalLink, GitFork, Sparkles } from "lucide-react";

const projects = [
  {
    title: "Mañana Rica",
    image: `${import.meta.env.BASE_URL}images/manana_rica.png`,
    desc: "Sitio web para una marca de desayunos sorpresa en Morelia. Incluye paquetes personalizados, extras y pedidos directos por WhatsApp.",
    stack: ["React", "JavaScript", "Tailwind CSS", "UX/UI"],
    demo: "https://mananarica.com/",
    github: null,
    featured: true,
  },
  {
    title: "Estudio Binario",
    image: `${import.meta.env.BASE_URL}images/estudio_binario.png`,
    desc: "Estudio de desarrollo enfocado en crear sitios web, tiendas en línea y soluciones digitales a medida para negocios y emprendedores.",
    stack: ["Desarrollo web", "Landing Pages", "E-Commerce"],
    demo: "https://estudiobinariomx.com/",
    github: null,
    featured: true,
  },
  {
    title: "Invitaciones Digitales (SaaS)",
    image: `${import.meta.env.BASE_URL}images/invitaciones.png`,
    desc: "Plataforma web para crear y gestionar invitaciones digitales para eventos.",
    stack: ["React", "Laravel", "PHP", "MySQL", "Tailwind CSS"],
    demo: null,
    github: "https://github.com/brendajguzman/InvitacionesByF",
    featured: true,
  },
  {
    title: "ERP Empresarial Multiempresa",
    image: `${import.meta.env.BASE_URL}images/erp.png`,
    desc: "Sistema ERP para administrar compras, ventas, inventarios, clientes, proveedores y procesos empresariales.",
    stack: ["PHP", "React", "JavaScript", "MySQL", "REST APIs"],
    demo: null,
    github: null,
  },
  {
    title: "Plataformas Digitales Institucionales",
    image: `${import.meta.env.BASE_URL}images/liceo.png`,
    desc: "Mantenimiento y mejora de plataformas académicas y administrativas, sitios web y herramientas de gestión institucional.",
    stack: ["WordPress", "HTML5", "CSS3", "JavaScript", "CRM"],
    demo: "https://www.liceomichoacano.edu.mx/",
    github: null,
  },
  {
    title: "LIQ Cursos",
    image: `${import.meta.env.BASE_URL}images/liq.png`,
    desc: "Desarrollo y mantenimiento de un sitio web para promocionar cursos y servicios digitales.",
    stack: ["WordPress", "PHP", "HTML5", "CSS3", "JavaScript"],
    demo: "https://liq.com.mx/",
    github: null,
  },
  {
    title: "Cumbre Clima",
    image: `${import.meta.env.BASE_URL}images/cumbreclima.png`,
    desc: "Actualización y mantenimiento de un sitio web institucional, con mejoras de contenido y navegación.",
    stack: ["WordPress", "HTML5", "CSS3", "JavaScript"],
    demo: "https://cumbreclima.com.mx/",
    github: null,
  },
  {
    title: "Conservatorio de las Rosas",
    image: `${import.meta.env.BASE_URL}images/conservatorio.png`,
    desc: "Mantenimiento y desarrollo de mejoras para plataformas web institucionales y sus funcionalidades.",
    stack: ["WordPress", "HTML5", "CSS3", "JavaScript"],
    demo: "https://www.conservatoriodelasrosas.edu.mx/Web/",
    github: null,
  },
  {
    title: "Sitio Web Corporativo",
    image: `${import.meta.env.BASE_URL}images/conti.png`,
    desc: "Colaboración en el desarrollo y evolución de un sitio web corporativo, con interfaces y funcionalidades dinámicas.",
    stack: ["PHP", "HTML5", "CSS3", "JavaScript"],
    demo: "https://contipapelerias.com.mx/",
    github: null,
  },
  {
    title: "Portafolio Profesional",
    image: `${import.meta.env.BASE_URL}images/portafolio.png`,
    desc: "Sitio personal para presentar mi experiencia, proyectos, habilidades y tecnologías como desarrolladora Full Stack.",
    stack: ["React", "JavaScript", "Tailwind CSS", "Vite"],
    demo: null,
    github: "https://github.com/brendajguzman",
  },
];

export default function Projects() {
  return (
    <section id="proyectos" className="py-24 bg-surface/30">
      <style>{`
        @keyframes projectAppear {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .project-enter {
          opacity: 0;
          animation: projectAppear 0.65s ease forwards;
        }

        .project-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease,
            border-color 0.3s ease;
          border: 1px solid transparent;
        }

        .project-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 16px 35px rgba(0, 0, 0, 0.10);
          border-color: var(--color-primary, currentColor);
        }

        .project-image {
          transition: transform 0.5s ease;
        }

        .project-card:hover .project-image {
          transform: scale(1.05);
        }

        @media (prefers-reduced-motion: reduce) {
          .project-enter {
            opacity: 1;
            animation: none;
          }
          .project-card,
          .project-image {
            transition: none;
          }
        }
      `}</style>

      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-12">
          <p className="text-accent text-sm font-medium tracking-widest uppercase mb-2">
            Mi trabajo
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text mb-3">
            Proyectos
          </h2>
          <p className="text-text/60 text-sm max-w-xl">
            Una selección de proyectos y soluciones digitales en los que he
            participado y desarrollado.
          </p>
          <div className="w-12 h-1 bg-primary rounded mt-5" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="project-card project-enter bg-surface rounded-2xl p-5 flex flex-col overflow-hidden"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="relative overflow-hidden rounded-xl mb-5">
                {p.image && (
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="project-image w-full h-48 object-cover"
                  />
                )}
                {p.featured && (
                  <span className="absolute top-3 left-3 flex items-center gap-1.5 bg-primary text-white text-xs font-medium px-3 py-1.5 rounded-full shadow">
                    <Sparkles size={13} />
                    Proyecto destacado
                  </span>
                )}
              </div>

              <h3 className="font-display font-semibold text-text text-lg mb-2">
                {p.title}
              </h3>

              <p className="text-text/70 text-sm leading-relaxed flex-1 mb-5">
                {p.desc}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {p.stack.map((t) => (
                  <span key={t} className="pill">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-5 mt-auto pt-4 border-t border-text/10">
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-muted hover:text-text text-sm transition-colors"
                  >
                    <GitFork size={15} />
                    Código
                  </a>
                )}

                {p.demo && (
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-accent hover:text-accent/70 text-sm transition-colors"
                  >
                    <ExternalLink size={15} />
                    Visitar sitio
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
