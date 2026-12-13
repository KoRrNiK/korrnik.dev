<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { pen, strokes, type Point } from '../lib/doodle'
import { theme } from '../lib/prefs'

const canvas = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
let current: Point[] | null = null
let ro: ResizeObserver | undefined
let frame = 0

const drawStroke = (pts: Point[]) => {
	if (!ctx || !pts.length) return
	ctx.beginPath()
	ctx.moveTo(pts[0].x, pts[0].y)
	if (pts.length === 1) ctx.lineTo(pts[0].x + 0.1, pts[0].y)
	for (let i = 1; i < pts.length - 1; i++) {
		ctx.quadraticCurveTo(pts[i].x, pts[i].y, (pts[i].x + pts[i + 1].x) / 2, (pts[i].y + pts[i + 1].y) / 2)
	}
	if (pts.length > 1) ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y)
	ctx.stroke()
}

const redraw = () => {
	frame = 0
	const c = canvas.value
	if (!c || !ctx) return
	const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
	const w = c.clientWidth
	const h = c.clientHeight
	if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
		c.width = Math.round(w * dpr)
		c.height = Math.round(h * dpr)
	}
	ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
	ctx.clearRect(0, 0, w, h)
	ctx.strokeStyle = getComputedStyle(c).getPropertyValue('--ink').trim() || '#1d3fbb'
	ctx.lineWidth = 2.6
	ctx.lineCap = 'round'
	ctx.lineJoin = 'round'
	strokes.value.forEach(drawStroke)
	if (current) drawStroke(current)
}

const schedule = () => {
	if (!frame) frame = requestAnimationFrame(redraw)
}

const at = (e: PointerEvent): Point => {
	const r = canvas.value!.getBoundingClientRect()
	return { x: e.clientX - r.left, y: e.clientY - r.top }
}

const down = (e: PointerEvent) => {
	if (!pen.value || e.button > 0) return
	canvas.value?.setPointerCapture(e.pointerId)
	current = [at(e)]
	schedule()
}
const move = (e: PointerEvent) => {
	if (!current) return
	current.push(at(e))
	schedule()
}
const up = () => {
	if (!current) return
	strokes.value = [...strokes.value, current]
	current = null
	schedule()
}

const onKey = (e: KeyboardEvent) => {
	if (e.key === 'Escape') pen.value = false
}

watch([strokes, theme], schedule)
watch(pen, (on) => (on ? window.addEventListener('keydown', onKey) : window.removeEventListener('keydown', onKey)))

onMounted(() => {
	ctx = canvas.value?.getContext('2d') ?? null
	ro = new ResizeObserver(schedule)
	if (canvas.value) ro.observe(canvas.value)
})
onBeforeUnmount(() => {
	ro?.disconnect()
	cancelAnimationFrame(frame)
	window.removeEventListener('keydown', onKey)
})
</script>

<template>
	<canvas
		ref="canvas"
		class="doodle"
		:class="{ on: pen }"
		aria-hidden="true"
		@pointerdown="down"
		@pointermove="move"
		@pointerup="up"
		@pointercancel="up"
	/>
</template>

<style scoped lang="scss">
$pen-cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Cpath d='M3 21 L5 15 L17 3 L21 7 L9 19 Z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E");

.doodle {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
	pointer-events: none;
	z-index: 2;

	&.on {
		pointer-events: auto;
		touch-action: none;
		cursor:
			$pen-cursor 2 22,
			crosshair;
	}
}
</style>
