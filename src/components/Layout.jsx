export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-surface">
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md">
        <div className="mx-auto max-w-[1200px] px-8 h-16 flex items-center justify-between">
          <span className="title-text text-on-surface">Portfolio</span>
          <nav className="flex gap-6">
            <a href="#projects" className="text-on-surface-variant text-sm hover:text-gold transition-colors">
              Projects
            </a>
            <a href="#tech" className="text-on-surface-variant text-sm hover:text-gold transition-colors">
              Tech Stack
            </a>
            <a href="#contact" className="text-on-surface-variant text-sm hover:text-gold transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="bg-surface-dim py-8 text-center">
        <p className="label-text text-on-surface-variant/60">
          &copy; 2026 Portfolio. Built with React + Tailwind CSS.
        </p>
      </footer>
    </div>
  )
}
