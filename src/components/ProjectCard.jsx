import TechBadge from './TechBadge'
import SectionReveal from './SectionReveal'

export default function ProjectCard({ project, delay = 0 }) {
  const content = (
    <div className="bg-surface-container-lowest rounded-card ghost-border card-hover overflow-hidden">
      <div className="aspect-[16/9] overflow-hidden bg-surface-container-high">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="title-text text-on-surface-variant">{project.title}</span>
          </div>
        )}
      </div>
      <div className="p-6">
        <h3 className="title-text text-on-surface">{project.title}</h3>
        <p className="text-on-surface-variant text-sm mt-2 line-clamp-2" style={{ lineHeight: '1.8' }}>
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.tech.map((t) => (
            <TechBadge key={t} label={t} />
          ))}
        </div>
      </div>
    </div>
  )

  if (project.url) {
    return (
      <SectionReveal delay={delay}>
        <a href={project.url} target="_blank" rel="noopener noreferrer" className="block cursor-pointer">
          {content}
        </a>
      </SectionReveal>
    )
  }

  return <SectionReveal delay={delay}>{content}</SectionReveal>
}
