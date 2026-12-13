import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const lenis = reduced ? null : new Lenis({ autoRaf: true })

export const scrollToY = (top: number) => {
	if (lenis) lenis.scrollTo(top, { duration: 1.1 })
	else window.scrollTo(0, top)
}
