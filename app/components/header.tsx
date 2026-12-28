'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const Header = () => {
  const pathname = usePathname()
  const isBlogPage = pathname.startsWith('/blog') || pathname.startsWith('/posts')

  return (
    <header className="bg-yellow-500 w-full top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <nav aria-label="Primary" className="flex items-center justify-between">
          <Link 
            href="/" 
            aria-current={pathname === '/' ? "page" : undefined}
            className="py-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-yellow-500 focus:ring-gray-900 rounded transition-all"
          >
            <div className="text-gray-900 font-light text-lg sm:text-2xl tracking-tight">
              <span className="font-normal">FRANCESCO</span> <span className="font-bold">RAMPAZZO</span>
            </div>
          </Link>

          <Link
            href="/blog"
            aria-current={isBlogPage ? "page" : undefined}
            className="text-gray-900 font-semibold text-sm sm:text-base px-3 py-1.5 rounded hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-yellow-500 focus:ring-gray-900 transition-colors"
          >
            Blog
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
