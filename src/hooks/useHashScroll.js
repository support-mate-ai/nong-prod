import { useEffect } from 'react'

// React renders after the page loads, so the browser cannot jump to a #section by itself.
export default function useHashScroll() {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])
}
