'use client'

import { About } from '@/types'
import { motion } from 'framer-motion'
import AnimatedSection from './AnimatedSection'

interface AboutContentProps {
  about: About
}

export default function AboutContent({ about }: AboutContentProps) {
  const { 
    full_name, 
    professional_title, 
    bio, 
    profile_photo,
    years_of_experience,
    email,
    linkedin_url,
    dribbble_url,
    behance_url,
    skills,
    tools
  } = about.metadata

  return (
    <AnimatedSection>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h1 className="text-display mb-4">{full_name}</h1>
            <p className="text-2xl text-secondary mb-8">{professional_title}</p>
            
            {years_of_experience && (
              <p className="text-xl mb-8">
                <span className="font-semibold">{years_of_experience}</span> years of experience
              </p>
            )}
            
            <div 
              className="prose prose-lg"
              dangerouslySetInnerHTML={{ __html: bio }}
            />

            <div className="flex gap-4 mt-8">
              {linkedin_url && (
                <a
                  href={linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-accent transition-colors"
                >
                  LinkedIn
                </a>
              )}
              {dribbble_url && (
                <a
                  href={dribbble_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-accent transition-colors"
                >
                  Dribbble
                </a>
              )}
              {behance_url && (
                <a
                  href={behance_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-accent transition-colors"
                >
                  Behance
                </a>
              )}
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="text-secondary hover:text-accent transition-colors"
                >
                  Email
                </a>
              )}
            </div>
          </div>

          {profile_photo && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-square rounded-lg overflow-hidden"
            >
              <img
                src={`${profile_photo.imgix_url}?w=800&h=800&fit=crop&auto=format,compress`}
                alt={full_name}
                className="w-full h-full object-cover"
              />
            </motion.div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {skills && skills.length > 0 && (
            <div>
              <h2 className="text-title mb-6">Skills</h2>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-gray-100 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {tools && tools.length > 0 && (
            <div>
              <h2 className="text-title mb-6">Tools</h2>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => (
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
        </div>
      </div>
    </AnimatedSection>
  )
}