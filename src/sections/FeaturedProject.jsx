import { featuredProject } from '../data/projects'
import TechBadge from '../components/TechBadge'
import GoldCta from '../components/GoldCta'
import SectionReveal from '../components/SectionReveal'

export default function FeaturedProject() {
  const p = featuredProject

  return (
    <section className="bg-surface-container-low">
      <div className="mx-auto max-w-[1200px] px-8 py-section">
        <SectionReveal>
          <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-12 items-center">
            {/* Image */}
            <div className="rounded-card overflow-hidden aspect-[16/10] bg-surface-container-high">
              {p.image ? (
                <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="headline-text text-on-surface-variant">{p.title}</span>
                </div>
              )}
            </div>

            {/* Text */}
            <div>
              <span className="label-text text-gold">FEATURED PROJECT</span>
              <h2 className="headline-text text-on-surface mt-3">{p.title}</h2>
              <p className="body-text text-on-surface-variant mt-4">{p.description}</p>

              <div className="flex flex-wrap gap-2 mt-6">
                {p.tech.map((t) => (
                  <TechBadge key={t} label={t} />
                ))}
              </div>

              <div className="flex gap-4 mt-8">
                <GoldCta href={p.url}>サイトを見る</GoldCta>
                <GoldCta variant="ghost">詳細</GoldCta>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
