import { ref, shallowRef } from 'vue'

export type Point = { x: number; y: number }

export const pen = ref(false)
export const strokes = shallowRef<Point[][]>([])

export const togglePen = () => {
	pen.value = !pen.value
}

export const clearStrokes = () => {
	strokes.value = []
}
