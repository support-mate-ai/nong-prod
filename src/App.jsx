import { lazy, Suspense } from 'react'
import Home from './pages/Home.jsx'
import { legalHub, legalPages } from './data/legalPages.js'

const Legal = lazy(() => import('./pages/Legal.jsx'))

export default function App() {
  const slug = window.location.pathname.replace(/^\/+|\/+$/g, '')
  const isLegal = slug === legalHub.slug || legalPages.some((page) => page.slug === slug)

  if (!isLegal) return <Home />
  return (
    <Suspense fallback={null}>
      <Legal slug={slug} />
    </Suspense>
  )
}
