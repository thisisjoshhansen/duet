import { useLayoutEffect, useRef } from 'react'

const REFERENCE_SIZE = 100 // px, used only for measuring

/**
 * Sizes an element's single line of text so it fills `fraction` of the
 * viewport width, without ever growing taller than the viewport allows.
 */
export function useFitText<T extends HTMLElement>(fraction = 0.9) {
  const ref = useRef<T>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const fit = () => {
      el.style.fontSize = `${REFERENCE_SIZE}px`
      const { width, height } = el.getBoundingClientRect()
      if (!width || !height) return

      const byWidth = (window.innerWidth * fraction * REFERENCE_SIZE) / width
      const byHeight = (window.innerHeight * fraction * REFERENCE_SIZE) / height
      el.style.fontSize = `${Math.min(byWidth, byHeight)}px`
    }

    fit()
    // Web fonts change the text's width once they arrive, so measure again.
    document.fonts?.ready.then(fit)
    document.fonts?.addEventListener('loadingdone', fit)
    window.addEventListener('resize', fit)
    return () => {
      document.fonts?.removeEventListener('loadingdone', fit)
      window.removeEventListener('resize', fit)
    }
  }, [fraction])

  return ref
}
