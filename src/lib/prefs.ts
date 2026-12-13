import { nextTick, ref } from 'vue'
import { onSystemChange, readMode, resolveTheme, type Theme, type ThemeMode } from './sun'

export type Lang = 'pl' | 'en'
export type { Theme, ThemeMode }

const root = document.documentElement
const themeColor: Record<Theme, string> = { light: '#3b3a36', dark: '#0e0e10' }

export const lang = ref<Lang>(root.lang === 'pl' ? 'pl' : 'en')
export const themeMode = ref<ThemeMode>(readMode())
export const theme = ref<Theme>(resolveTheme(themeMode.value))

const save = (key: string, value: string | null) => {
	try {
		if (value === null) localStorage.removeItem(key)
		else localStorage.setItem(key, value)
	} catch {}
}

const applyLang = (value: Lang) => {
	lang.value = value
	root.lang = value
	save('lang', value)
}

const paintTheme = (value: Theme) => {
	theme.value = value
	root.dataset.theme = value
	document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor[value])
}

const applyMode = (mode: ThemeMode) => {
	themeMode.value = mode
	paintTheme(resolveTheme(mode))
	save('theme', mode === 'auto' ? null : mode)
}

const followAuto = () => {
	if (themeMode.value !== 'auto') return
	const next = resolveTheme('auto')
	if (next !== theme.value) void transition(() => paintTheme(next))
}

paintTheme(theme.value)
onSystemChange(followAuto)
window.setInterval(followAuto, 60_000)
document.addEventListener('visibilitychange', () => document.hidden || followAuto())

const transition = async (apply: () => void, from?: { x: number; y: number }) => {
	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
	if (!('startViewTransition' in document) || reduce) {
		apply()
		return
	}
	if (from) root.dataset.vt = 'circle'
	const vt = document.startViewTransition(async () => {
		apply()
		await nextTick()
	})
	if (from) {
		const r = Math.hypot(Math.max(from.x, innerWidth - from.x), Math.max(from.y, innerHeight - from.y))
		vt.ready
			.then(() =>
				root.animate(
					{
						clipPath: [
							`circle(0px at ${from.x}px ${from.y}px)`,
							`circle(${r}px at ${from.x}px ${from.y}px)`,
						],
					},
					{
						duration: 650,
						easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
						pseudoElement: '::view-transition-new(root)',
					},
				),
			)
			.catch(() => {})
	}
	await vt.finished.catch(() => {})
	delete root.dataset.vt
}

export const setLang = (value: Lang) => {
	if (value !== lang.value) void transition(() => applyLang(value))
}

export const nextThemeMode = (): ThemeMode => {
	const mode = themeMode.value
	if (mode === 'auto') return theme.value === 'dark' ? 'light' : 'dark'
	return mode === resolveTheme('auto') ? 'auto' : mode === 'dark' ? 'light' : 'dark'
}

export const setThemeMode = (mode: ThemeMode, from?: { x: number; y: number }) => {
	if (mode === themeMode.value) return
	if (resolveTheme(mode) === theme.value) applyMode(mode)
	else void transition(() => applyMode(mode), from)
}
