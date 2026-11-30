import ProjectCard from '../components/ProjectCard'
import unab_bus from '../assets/unab_bus.webp'
import portfolio from '../assets/portfolio.webp'
import cde_conecta from '../assets/cde_conecta.webp'
import muve from '../assets/muve.webp'
import tasalo from '../assets/tasalo.webp'

const projects = [
  {
    title: "Tásalo",
    description: "Plataforma que reúne en un mapa los anuncios de locales, oficinas y bodegas de 12 ciudades de Colombia y calcula si rinden: arriendo de mercado, rentabilidad bruta y neta, precio por m² y un puntaje de 0 a 100. Next.js, Supabase, scraper diario con GitHub Actions y pagos con Mercado Pago.",
    img: tasalo,
    link: "https://tasalo.lat",
    linkLabel: "Ver sitio",
  },
  {
    title: "CDE Conecta",
    description: "CRM para el Centro de Desarrollo Empresarial de la UNAB, presentado en el UNAB Venture Challenge 2026. Reemplaza un libro de Excel de 30 hojas con ficha 360 por empresa, citas, eventos con QR y cinco agentes de IA coordinados por un enrutador con salida estructurada validada con zod.",
    img: cde_conecta,
    link: "https://cdeunab.lat",
    linkLabel: "Ver sitio",
  },
  {
    title: "MuVe",
    description: "Sitio web de MuVe, software house en Colombia que construye páginas web, tiendas online, sistemas a la medida y automatización con IA. Diseño responsive con tema claro y oscuro, SEO con JSON-LD y analítica.",
    img: muve,
    link: "https://muve.vc",
    linkLabel: "Ver sitio",
  },
  {
    title: "Bus Unab",
    description: "Sistema de transporte universitario desarrollado con Laravel, Kotlin Multiplatform, MySQL y Firebase, con API REST, autenticación y panel de administración mediante Filament.",
    img: unab_bus,
    link: "https://github.com/JaimeMrF/bus_unab",
  },
  {
    title: "Portafolio",
    description: "Portafolio web desarrollado con React y Vite, con diseño responsive y componentes reutilizables para presentar proyectos, tecnologías y experiencia en desarrollo de software.",
    img: portfolio,
    link: "https://github.com/JaimeMrF/my-portfolio",
  }
]

function Proyectos() {
  return (
    <section className="projects-page px-4 sm:px-6 lg:px-10 py-10 sm:py-14 max-w-6xl mx-auto">
      <h1 className="projects-heading text-black dark:text-white mb-8">
        Proyectos
      </h1>

      <div className="projects-grid flex flex-wrap justify-start gap-6">
        {projects.map((project) => (
          <div key={project.title} className="project-grid-item w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
            <ProjectCard
              img={project.img}
              title={project.title}
              description={project.description}
              link={project.link}
              linkLabel={project.linkLabel}
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default Proyectos