<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { AnimatePresence, motion } from 'motion-v'
import { lang } from '../lib/prefs'
import { strokes as drawn } from '../lib/doodle'
import { t } from '../content/i18n'

const filter = `sketch-${useId()}`
const svg = ref<SVGSVGElement | null>(null)
const look = ref({ x: 0, y: 0 })
const said = ref<string | null>(null)
let timer: number | undefined
let next = 0

const strokes = [
	{
		d: 'M62 92 C58 76 60 60 64 44 C66 39 70 41 74 47 L88 63 C96 60 108 60 116 63 L131 46 C135 40 139 40 140 45 C143 60 144 78 139 93 C136 112 120 122 100 122 C80 122 65 112 62 92 Z',
		w: 2.6,
	},
	{
		d: 'M64 90 C60 74 62 58 65 46 M139 47 C142 62 142 80 137 95 C132 113 118 120 99 120',
		w: 1.2,
		faint: true,
	},
	{ d: 'M70 53 L79 63 M133 53 L124 63', w: 1.6 },
	{ d: 'M74 115 C61 133 56 156 60 178 C61 185 68 188 77 186', w: 2.6 },
	{ d: 'M126 115 C139 133 144 156 140 178 C139 185 131 188 123 186', w: 2.6 },
	{ d: 'M77 186 C83 179 92 179 96 186 C98 189 102 189 104 186 C108 179 117 179 123 186', w: 2.4 },
	{ d: 'M140 177 C165 178 179 161 173 140 C169 127 160 125 156 132', w: 2.6, swish: true },
	{ d: 'M94 132 L100 138 L106 132', w: 1.6 },
	{ d: 'M129 150 L135 144 M129 160 L137 152 M130 170 L138 162', w: 1.2, faint: true },
	{ d: 'M100 108 C98 113 93 114 90 111 M100 108 C102 113 107 114 110 111', w: 1.6 },
	{ d: 'M57 99 L80 103 M57 110 L80 108 M143 99 L120 103 M143 110 L120 108', w: 1.3 },
]
const view = { once: true, margin: '0px 0px -15% 0px' as const }

const onPointer = (e: PointerEvent) => {
	const r = svg.value?.getBoundingClientRect()
	if (!r) return
	const dx = e.clientX - (r.left + r.width * 0.5)
	const dy = e.clientY - (r.top + r.height * 0.44)
	const len = Math.hypot(dx, dy) || 1
	const reach = Math.min(len / 160, 1) * 3
	look.value = { x: (dx / len) * reach, y: (dy / len) * reach }
}

let nextDrawn = 0

const say = (line: string) => {
	said.value = line
	window.clearTimeout(timer)
	timer = window.setTimeout(() => (said.value = null), 2600)
}

const pet = () => {
	const lines = t.value.catLines
	say(lines[next++ % lines.length])
}

watch(drawn, (now, before) => {
	const stroke = now.length > before.length ? now[now.length - 1] : undefined
	const canvas = document.querySelector('.doodle')
	const cat = svg.value?.getBoundingClientRect()
	if (!stroke || !canvas || !cat) return
	const c = canvas.getBoundingClientRect()
	const pad = 16
	const hit = stroke.some(
		({ x, y }) =>
			x + c.left > cat.left - pad &&
			x + c.left < cat.right + pad &&
			y + c.top > cat.top - pad &&
			y + c.top < cat.bottom + pad,
	)
	if (!hit) return
	const lines = t.value.catDrawnLines
	say(lines[nextDrawn++ % lines.length])
})

watch(lang, () => (said.value = null))
onMounted(() => window.addEventListener('pointermove', onPointer, { passive: true }))
onBeforeUnmount(() => {
	window.removeEventListener('pointermove', onPointer)
	window.clearTimeout(timer)
})
</script>

<template>
	<motion.button
		class="cat"
		type="button"
		:aria-label="t.catButton"
		:while-hover="{ rotate: -2 }"
		:while-press="{ scale: 0.95 }"
		:transition="{ type: 'spring', stiffness: 400, damping: 18 }"
		@click="pet"
	>
		<span class="speech" aria-live="polite">
			<AnimatePresence mode="wait">
				<motion.span
					v-if="said"
					:key="said"
					class="bubble"
					:initial="{ opacity: 0, y: 8, scale: 0.85 }"
					:animate="{ opacity: 1, y: 0, scale: 1 }"
					:exit="{ opacity: 0, y: -6, scale: 0.9 }"
					:transition="{ type: 'spring', stiffness: 500, damping: 26 }"
					>{{ said
					}}<svg class="bubble-tail" viewBox="0 0 22 18" aria-hidden="true">
						<path d="M1 0 C6 6 8 11 4 17 C11 13 16 7 20 0" /></svg
				></motion.span>
			</AnimatePresence>
		</span>

		<svg ref="svg" class="drawing" viewBox="0 0 200 210" aria-hidden="true">
			<defs>
				<filter :id="filter" x="-10%" y="-10%" width="120%" height="120%">
					<feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" />
					<feDisplacementMap in="SourceGraphic" scale="3.2" />
				</filter>
			</defs>
			<g :filter="`url(#${filter})`">
				<motion.path
					v-for="(s, i) in strokes"
					:key="i"
					:d="s.d"
					:class="{ faint: s.faint, swish: s.swish }"
					:stroke-width="s.w"
					:initial="{ pathLength: 0 }"
					:while-in-view="{ pathLength: 1 }"
					:in-view-options="view"
					:transition="{ duration: 0.45, delay: i * 0.16, ease: 'easeInOut' }"
				/>
				<motion.g
					:initial="{ opacity: 0 }"
					:while-in-view="{ opacity: 1 }"
					:in-view-options="view"
					:transition="{ delay: strokes.length * 0.16, duration: 0.3 }"
				>
					<g class="eyes">
						<ellipse cx="86" cy="91" rx="7.5" ry="8" />
						<ellipse cx="114" cy="91" rx="7.5" ry="8" />
						<g :transform="`translate(${look.x} ${look.y})`">
							<circle class="pupil" cx="86" cy="92" r="3.2" />
							<circle class="pupil" cx="114" cy="92" r="3.2" />
						</g>
					</g>
					<path class="nose" d="M95.5 102 Q100 100 104.5 102 L100 108 Z" />
				</motion.g>
			</g>
		</svg>

		<span class="caption">
			<svg viewBox="0 0 40 26" aria-hidden="true">
				<path d="M36 22 C 26 21, 14 15, 8 5 M8 5 L6 14 M8 5 L17 8" />
			</svg>
			{{ t.catCaption }}
		</span>
	</motion.button>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;

.cat {
	position: relative;
	display: block;
	box-sizing: border-box;
	width: 260px;
	height: $line * 9;
	padding: 0;
	border: 0;
	background: none;
	color: var(--ink);
	font: inherit;
	text-align: left;
	cursor: pointer;

	&:hover .nose {
		fill: var(--ink);
	}
}

.drawing {
	display: block;
	width: 260px;
	height: $line * 8;
	overflow: visible;

	path,
	ellipse {
		fill: none;
		stroke: currentColor;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	ellipse {
		stroke-width: 2;
	}

	.faint {
		opacity: 0.45;
	}

	.pupil {
		fill: currentColor;
	}

	.nose {
		fill: var(--red);
		stroke: none;
	}
}

.eyes {
	transform-box: fill-box;
	transform-origin: center;
	animation: blink 5s infinite;
}

.swish {
	transform-box: view-box;
	transform-origin: 140px 177px;
	animation: swish 4s ease-in-out infinite;
}

@include reduced-motion {
	.eyes,
	.swish {
		animation: none;
	}
}

@keyframes blink {
	0%,
	94%,
	100% {
		transform: scaleY(1);
	}
	96% {
		transform: scaleY(0.1);
	}
}

@keyframes swish {
	50% {
		transform: rotate(-7deg);
	}
}

.caption {
	display: flex;
	align-items: center;
	gap: 8px;
	height: $line;
	padding-left: 96px;
	font-family: var(--hand);
	font-size: 24px;
	line-height: $line;
	white-space: nowrap;
	color: var(--red);

	svg {
		width: $line;
		height: 22px;
		margin-top: -14px;
		overflow: visible;
	}

	path {
		fill: none;
		stroke: var(--red);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
}

.speech {
	position: absolute;
	left: 100px;
	right: -24px;
	bottom: calc(100% - 40px);
	display: flex;
	justify-content: flex-start;
	pointer-events: none;
	z-index: 3;
}

.bubble {
	position: relative;
	display: block;
	max-width: 100%;
	padding: 6px 16px;
	font-family: var(--hand);
	font-size: 24px;
	line-height: 28px;
	text-align: center;
	color: var(--ink);
	background: var(--paper);
	border: 2px solid var(--ink);
	border-radius: 255px 18px 225px 18px / 18px 225px 18px 255px;
	box-shadow: 3px 3px 0 var(--rule);
	transform-origin: 32px 100%;
}

.bubble-tail {
	position: absolute;
	left: 22px;
	top: calc(100% - 2px);
	width: 22px;
	height: 18px;
	overflow: visible;

	path {
		fill: var(--paper);
		stroke: var(--ink);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
}
</style>
