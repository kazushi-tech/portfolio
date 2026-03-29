import TechBadge from '../components/TechBadge'
import SectionReveal from '../components/SectionReveal'

const categories = [
  {
    label: 'FRONTEND',
    items: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
  },
  {
    label: 'AI / API',
    items: ['Claude AI', 'Gemini (画像生成)'],
  },
  {
    label: 'DESIGN',
    items: ['Stitch 2', 'Figma'],
  },
  {
    label: 'INFRASTRUCTURE',
    items: ['Vercel', 'GitHub', 'Render'],
  },
]

export default function TechStack() {
  return (
    <section id="tech" className="bg-surface-container-low">
      <div className="mx-auto max-w-[1200px] px-8 py-section">
        <SectionReveal>
          <h2 className="headline-text text-on-surface mb-12">Tech Stack</h2>
        </SectionReveal>

        <div className="flex flex-col gap-10">
          {categories.map((cat, ci) => (
            <SectionReveal key={cat.label} delay={ci * 100}>
              <h3 className="label-text text-gold">{cat.label}</h3>
              <div className="flex flex-wrap gap-3 mt-4">
                {cat.items.map((item) => (
                  <TechBadge key={item} label={item} size="lg" />
                ))}
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
