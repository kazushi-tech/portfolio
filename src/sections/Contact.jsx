import GoldCta from '../components/GoldCta'
import SectionReveal from '../components/SectionReveal'

export default function Contact() {
  return (
    <section id="contact" className="bg-surface">
      <div className="mx-auto max-w-[1200px] px-8 py-section text-center">
        <SectionReveal>
          <h2 className="headline-text text-on-surface">Contact</h2>
          <p className="body-text text-on-surface-variant mt-4">
            お気軽にお問い合わせください
          </p>

          <div className="mt-8">
            <GoldCta href="mailto:contact@example.com">メールを送る</GoldCta>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <a
              href="#"
              className="w-11 h-11 rounded-card bg-surface-container-lowest ghost-border flex items-center justify-center text-on-surface-variant hover:border-gold hover:text-gold transition-colors"
              aria-label="GitHub"
            >
              <span className="material-symbols-outlined text-xl">code</span>
            </a>
            <a
              href="#"
              className="w-11 h-11 rounded-card bg-surface-container-lowest ghost-border flex items-center justify-center text-on-surface-variant hover:border-gold hover:text-gold transition-colors"
              aria-label="LinkedIn"
            >
              <span className="material-symbols-outlined text-xl">person</span>
            </a>
            <a
              href="#"
              className="w-11 h-11 rounded-card bg-surface-container-lowest ghost-border flex items-center justify-center text-on-surface-variant hover:border-gold hover:text-gold transition-colors"
              aria-label="Twitter"
            >
              <span className="material-symbols-outlined text-xl">chat</span>
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
