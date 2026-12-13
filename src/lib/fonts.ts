import { onMounted, ref } from 'vue'

const faces = ['400 1em Kalam', '700 1em Kalam', '400 1em Caveat', '700 1em Caveat']

export const useFontsReady = (timeout = 2500) => {
	const ready = ref(false)

	const done = () => {
		if (ready.value) return
		ready.value = true
		document.documentElement.classList.add('loaded')
	}

	onMounted(() => {
		void Promise.allSettled(faces.map((face) => document.fonts.load(face, 'aą'))).then(done)
		window.setTimeout(done, timeout)
	})

	return ready
}
