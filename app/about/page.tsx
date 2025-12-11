import { getAbout, getDesignPrinciples } from '@/lib/cosmic'
import { About, DesignPrinciple } from '@/types'
import AboutContent from '@/components/AboutContent'
import DesignPrinciplesGrid from '@/components/DesignPrinciplesGrid'
import AnimatedSection from '@/components/AnimatedSection'

export default async function AboutPage() {
  const about = await getAbout() as About | null
  const principles = await getDesignPrinciples() as DesignPrinciple[]

  if (!about) {
    return <div>About information not found</div>
  }

  return (
    <div className="pt-32 pb-24">
      <AboutContent about={about} />
      
      {principles.length > 0 && (
        <AnimatedSection delay={0.3}>
          <div className="container mx-auto px-6 mt-32">
            <h2 className="text-headline mb-16">Design Principles</h2>
            <DesignPrinciplesGrid principles={principles} />
          </div>
        </AnimatedSection>
      )}
    </div>
  )
}