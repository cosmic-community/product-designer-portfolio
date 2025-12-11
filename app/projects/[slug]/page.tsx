import { getProjectBySlug, getProjects } from '@/lib/cosmic'
import { Project } from '@/types'
import { notFound } from 'next/navigation'
import ProjectDetail from '@/components/ProjectDetail'

export async function generateStaticParams() {
  const projects = await getProjects() as Project[]
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await getProjectBySlug(slug) as Project | null

  if (!project) {
    notFound()
  }

  return <ProjectDetail project={project} />
}