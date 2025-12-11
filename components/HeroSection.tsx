'use client'

import { ReusableSection } from '@/types'
import { motion } from 'framer-motion'
import Link from 'next/link'

interface HeroSectionProps {
  section: ReusableSection
}

export default function HeroSection({ section }: HeroSectionProps) {
  const { section_title, section_content, background_color, media, cta_text, cta_link } = section.metadata

  return (
    <section 
      className="relative min-h-screen flex items-center"
      style={{ backgroundColor: background_color || '#f8f9fa' }}
    >
      {media && (
        <div className="absolute inset-0 opacity-20">
          <img
            src={`${media.imgix_url}?w=1920&h=1080&fit=crop&auto=format,compress`}
            alt={section_title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <h1 className="text-display mb-8 text-balance">{section_title}</h1>
          <div 
            className="text-2xl text-secondary mb-12 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: section_content }}
          />
          
          {cta_text && cta_link && (
            <Link
              href={cta_link}
              className="inline-block px-8 py-4 bg-primary text-white rounded-full hover:bg-accent transition-colors"
            >
              {cta_text}
            </Link>
          )}
        </motion.div>
      </div>
    </section>
  )
}