'use client'

import { Project } from '@/types'
import Link from 'next/link'
import { motion } from 'framer-motion'

interface ProjectGridProps {
  projects: Project[]
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  if (!projects || projects.length === 0) {
    return <div className="text-center text-secondary">No projects available</div>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {projects.map((project, index) => {
        if (!project || !project.metadata) {
          return null
        }

        const { project_title, short_description, thumbnail, project_type } = project.metadata

        return (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link href={`/projects/${project.slug}`} className="group block">
              <div className="relative overflow-hidden rounded-lg mb-6 aspect-[4/3]">
                {thumbnail && (
                  <img
                    src={`${thumbnail.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
                    alt={project_title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </div>
              
              <div className="flex items-center gap-3 mb-3">
                {project_type && (
                  <span className="text-sm text-accent font-medium">
                    {project_type.value}
                  </span>
                )}
              </div>
              
              <h3 className="text-title mb-3 group-hover:text-accent transition-colors">
                {project_title}
              </h3>
              
              <p className="text-secondary leading-relaxed">
                {short_description}
              </p>
            </Link>
          </motion.div>
        )
      })}
    </div>
  )
}