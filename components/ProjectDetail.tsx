'use client'

import { Project } from '@/types'
import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

interface ProjectDetailProps {
  project: Project
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const { 
    project_title, 
    short_description, 
    case_study, 
    thumbnail, 
    gallery,
    client,
    project_type,
    role,
    timeline,
    deliverables,
    tools_used,
    live_url,
    prototype_url
  } = project.metadata

  return (
    <div className="pt-32 pb-24">
      <AnimatedSection>
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              {project_type && (
                <span className="text-sm text-accent font-medium">
                  {project_type.value}
                </span>
              )}
            </div>
            
            <h1 className="text-display mb-6">{project_title}</h1>
            <p className="text-2xl text-secondary leading-relaxed">
              {short_description}
            </p>
          </div>

          {thumbnail && (
            <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden mb-16">
              <img
                src={`${thumbnail.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
                alt={project_title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {client && (
              <div>
                <h3 className="font-semibold mb-2">Client</h3>
                <p className="text-secondary">{client}</p>
              </div>
            )}
            
            {role && (
              <div>
                <h3 className="font-semibold mb-2">Role</h3>
                <p className="text-secondary">{role}</p>
              </div>
            )}
            
            {timeline && (
              <div>
                <h3 className="font-semibold mb-2">Timeline</h3>
                <p className="text-secondary">{timeline}</p>
              </div>
            )}
          </div>

          {case_study && (
            <div 
              className="prose prose-lg max-w-none mb-16"
              dangerouslySetInnerHTML={{ __html: case_study }}
            />
          )}

          {gallery && gallery.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
              {gallery.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative aspect-[4/3] rounded-lg overflow-hidden"
                >
                  <img
                    src={`${image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
                    alt={`${project_title} gallery ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </div>
          )}

          <div className="border-t border-gray-200 pt-12">
            {deliverables && (
              <div className="mb-8">
                <h3 className="font-semibold mb-4">Deliverables</h3>
                <p className="text-secondary leading-relaxed">{deliverables}</p>
              </div>
            )}

            {tools_used && tools_used.length > 0 && (
              <div className="mb-8">
                <h3 className="font-semibold mb-4">Tools Used</h3>
                <div className="flex flex-wrap gap-2">
                  {tools_used.map((tool, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gray-100 rounded-full text-sm"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-4">
              {live_url && (
                <a
                  href={live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 bg-primary text-white rounded-full hover:bg-accent transition-colors"
                >
                  View Live Site
                </a>
              )}
              
              {prototype_url && (
                <a
                  href={prototype_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3 border border-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                >
                  View Prototype
                </a>
              )}
            </div>
          </div>
        </div>
      </AnimatedSection>
    </div>
  )
}