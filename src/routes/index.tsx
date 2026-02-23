import { createFileRoute } from '@tanstack/react-router'
import { Header } from '../components/Header'
import { HeroSection } from '../components/HeroSection'
import { SpecialtiesSection } from '../components/SpecialtiesSection'
import { ProjectsSection } from '../components/ProjectsSection'
import { ContactSection } from '../components/ContactSection'
import { Footer } from '../components/Footer'
import { BackgroundDoodles } from '../components/BackgroundDoodles'

export const Route = createFileRoute('/')({ component: Portfolio })

function Portfolio() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col pt-12 pb-24 px-4 sm:px-6 md:px-12 lg:px-24">
      <BackgroundDoodles />
      <Header />

      <main className="max-w-5xl w-full mx-auto relative z-10 grow">
        <HeroSection />
        <SpecialtiesSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
