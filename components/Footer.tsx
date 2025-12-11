import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">Portfolio</h3>
            <p className="text-gray-400">
              Showcasing product design and design systems work
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4">Navigation</h3>
            <div className="flex flex-col gap-2">
              <Link href="/projects" className="text-gray-400 hover:text-white">
                Projects
              </Link>
              <Link href="/about" className="text-gray-400 hover:text-white">
                About
              </Link>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-4">Connect</h3>
            <p className="text-gray-400">
              Built with Cosmic CMS
            </p>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>{currentYear} All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}