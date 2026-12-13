export type Theme = 'light' | 'dark'
export type ThemeMode = Theme | 'auto'

const rad = Math.PI / 180
const darkBelow = -4

export const sunElevation = (date: Date, lat: number, lon: number) => {
	const d = date.getTime() / 86400000 - 10957.5
	const g = (357.529 + 0.98560028 * d) * rad
	const l = (280.459 + 0.98564736 * d + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad
	const e = (23.439 - 0.00000036 * d) * rad
	const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l))
	const dec = Math.asin(Math.sin(e) * Math.sin(l))
	const ha = (280.46061837 + 360.98564736629 * d + lon) * rad - ra
	const sinEl = Math.sin(lat * rad) * Math.sin(dec) + Math.cos(lat * rad) * Math.cos(dec) * Math.cos(ha)
	return Math.asin(sinEl) / rad
}

// shortcut: position guessed from the time zone (no geolocation prompt), off by up to ~30 min of daylight
export const guessPosition = (year = new Date().getFullYear()) => {
	const jan = new Date(year, 0, 1).getTimezoneOffset()
	const jul = new Date(year, 6, 1).getTimezoneOffset()
	const standardHours = -Math.max(jan, jul) / 60
	const south = jan < jul
	return { lat: south ? -35 : 50, lon: standardHours * 15 }
}

const systemDark = matchMedia('(prefers-color-scheme: dark)')

export const isSunDown = (date = new Date()) => {
	const { lat, lon } = guessPosition(date.getFullYear())
	return sunElevation(date, lat, lon) < darkBelow
}

export const resolveTheme = (mode: ThemeMode, date = new Date()): Theme =>
	mode !== 'auto' ? mode : systemDark.matches || isSunDown(date) ? 'dark' : 'light'

export const readMode = (): ThemeMode => {
	try {
		const stored = localStorage.getItem('theme')
		if (stored === 'light' || stored === 'dark') return stored
	} catch {}
	return 'auto'
}

export const onSystemChange = (fn: () => void) => systemDark.addEventListener('change', fn)
