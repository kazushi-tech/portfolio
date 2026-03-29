import Layout from './components/Layout'
import HeroSection from './sections/HeroSection'
import FeaturedProject from './sections/FeaturedProject'
import ProjectsGrid from './sections/ProjectsGrid'
import TechStack from './sections/TechStack'
import Contact from './sections/Contact'

export default function App() {
  return (
    <Layout>
      <HeroSection />
      <FeaturedProject />
      <ProjectsGrid />
      <TechStack />
      <Contact />
    </Layout>
  )
}
