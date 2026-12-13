import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'
import { categories, type Category } from '../content/projects'
import { pen } from './doodle'
import { scrollToY } from './scroll'

const flipMs = 700

const findPage = () => categories.find((c) => location.hash === `#${c.id}`)

export const useProjectRoute = (book: Ref<HTMLElement | null>, onOpened: () => void) => {
	const current = ref<Category | undefined>(findPage())
	const shown = ref<Category | undefined>(current.value)
	let returnY = 0
	let lastId = ''
	let timer: number | undefined

	const onHash = () => {
		const next = findPage()
		if (!next && location.href.endsWith('#')) history.replaceState(null, '', location.pathname + location.search)
		if (next === current.value) return
		window.clearTimeout(timer)

		if (next) {
			if (!current.value) returnY = window.scrollY
			shown.value = next
			lastId = next.id
			pen.value = false
			scrollToY(Math.max((book.value?.offsetTop ?? 0) - 24, 0))
			timer = window.setTimeout(onOpened, flipMs)
		} else {
			timer = window.setTimeout(() => {
				scrollToY(returnY)
				document.querySelector<HTMLElement>(`a[href="#${lastId}"]`)?.focus({ preventScroll: true })
			}, flipMs)
		}
		current.value = next
	}

	const onKey = (e: KeyboardEvent) => {
		if (e.key === 'Escape' && current.value) location.hash = ''
	}

	onMounted(() => {
		window.addEventListener('hashchange', onHash)
		window.addEventListener('keydown', onKey)
	})
	onBeforeUnmount(() => {
		window.removeEventListener('hashchange', onHash)
		window.removeEventListener('keydown', onKey)
		window.clearTimeout(timer)
	})

	return { current, shown }
}
