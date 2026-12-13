export const ease = [0.2, 0.7, 0.2, 1] as const
export const inView = { once: true, margin: '0px 0px -12% 0px' as const }

export const titleClip = {
	from: 'inset(-30% 100% -30% -8%)',
	to: 'inset(-30% -12% -30% -8%)',
}

// Chrome applies clip-path to IntersectionObserver, so an observed element must keep an edge inside its box
const headingClip = {
	from: 'inset(-30% 100% -30% 0)',
	to: 'inset(-30% -12% -30% 0)',
}

export const intro = (delay: number) => ({
	initial: { opacity: 0, y: 12 },
	animate: { opacity: 1, y: 0 },
	transition: { duration: 0.7, delay, ease },
})

export const reveal = (delay = 0) => ({
	initial: { opacity: 0, y: 14 },
	whileInView: { opacity: 1, y: 0 },
	inViewOptions: inView,
	transition: { duration: 0.6, delay, ease },
})

export const written = (delay = 0) => ({
	initial: { clipPath: headingClip.from },
	whileInView: { clipPath: headingClip.to },
	inViewOptions: inView,
	transition: { duration: 0.8, delay, ease: 'easeOut' },
})
