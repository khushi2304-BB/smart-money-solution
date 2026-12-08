import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Makes "/#section" links work inside the SPA: scrolls to the matching
 * element after navigation, or to the top of the page when there is no hash.
 */
export default function ScrollToHash() {
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash, key])

  return null
}
