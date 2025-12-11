import { getProjects, getSectionBySlug } from '@/lib/cosmic'
import { Project, ReusableSection } from '@/types'
import HeroSection from '@/components/HeroSection'
import ProjectGrid from '@/components/ProjectGrid'
import TestimonialSection from '@/components/TestimonialSection'

export default async function HomePage() {
  const projects = await getProjects() as Project[]
  const heroSection = await getSectionBySlug('hero-section') as ReusableSection | null
  const testimonialSection = await getSectionBySlug('testimonial-sarah-johnson') as ReusableSection | null
  
  // Filter featured projects
  const featuredProjects = projects.filter(project => project.metadata?.featured === true)

  return (
    <>
      {heroSection && <HeroSection section={heroSection} />}
      
      <section className="py-24">
        <div className="container mx-auto px-6">
          <h2 className="text-headline mb-16 text-center">Featured Work</h2>
          <ProjectGrid projects={featuredProjects} />
        </div>
      </section>

      {testimonialSection && <TestimonialSection section={testimonialSection} />}
    </>
  )
}