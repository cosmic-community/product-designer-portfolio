import { getProjects } from '@/lib/cosmic'
import { Project } from '@/types'
import ProjectGrid from '@/components/ProjectGrid'
import AnimatedSection from '@/components/AnimatedSection'

export default async function ProjectsPage() {
  const projects = await getProjects() as Project[]

  return (
    <div className="pt-32 pb-24">
      <AnimatedSection>
        <div className="container mx-auto px-6">
          <h1 className="text-display mb-8">All Projects</h1>
          <p className="text-xl text-secondary max-w-2xl mb-16">
            A collection of product design work spanning mobile apps, design systems, and web experiences.
          </p>
        </div>
      </AnimatedSection>

      <div className="container mx-auto px-6">
        <ProjectGrid projects={projects} />
      </div>
    </div>
  )
}