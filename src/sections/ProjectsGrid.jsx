import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import SectionReveal from '../components/SectionReveal'

export default function ProjectsGrid() {
  return (
    <section id="projects" className="bg-surface">
      <div className="mx-auto max-w-[1200px] px-8 py-section">
        <SectionReveal>
          <h2 className="headline-text text-on-surface mb-12">Projects</h2>
        </SectionReveal>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(340px,1fr))] gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}
