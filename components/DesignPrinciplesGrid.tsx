'use client'

import { DesignPrinciple } from '@/types'
import { motion } from 'framer-motion'

interface DesignPrinciplesGridProps {
  principles: DesignPrinciple[]
}

export default function DesignPrinciplesGrid({ principles }: DesignPrinciplesGridProps) {
  if (!principles || principles.length === 0) {
    return <div className="text-center text-secondary">No design principles available</div>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {principles.map((principle, index) => {
        if (!principle || !principle.metadata) {
          return null
        }

        const { principle_title, description, visual_example, category } = principle.metadata

        return (
          <motion.div
            key={principle.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow"
          >
            {visual_example && (
              <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden mb-6">
                <img
                  src={`${visual_example.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
                  alt={principle_title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            
            <div className="flex items-center gap-3 mb-4">
              {category && (
                <span className="text-sm text-accent font-medium">
                  {category.value}
                </span>
              )}
            </div>
            
            <h3 className="text-title mb-4">{principle_title}</h3>
            
            <div 
              className="text-secondary prose"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          </motion.div>
        )
      })}
    </div>
  )
}