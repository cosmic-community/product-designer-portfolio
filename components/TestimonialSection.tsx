'use client'

import { ReusableSection } from '@/types'
import { motion } from 'framer-motion'

interface TestimonialSectionProps {
  section: ReusableSection
}

export default function TestimonialSection({ section }: TestimonialSectionProps) {
  const { section_title, section_content, background_color, media } = section.metadata

  return (
    <section 
      className="py-24"
      style={{ backgroundColor: background_color || '#ffffff' }}
    >
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-headline mb-12">{section_title}</h2>
          
          {media && (
            <div className="w-24 h-24 mx-auto mb-8 rounded-full overflow-hidden">
              <img
                src={`${media.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                alt={section_title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          
          <div 
            className="text-xl text-secondary leading-relaxed prose prose-lg mx-auto"
            dangerouslySetInnerHTML={{ __html: section_content }}
          />
        </motion.div>
      </div>
    </section>
  )
}