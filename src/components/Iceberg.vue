<script setup lang="ts">
import { useId } from 'vue'
import { motion } from 'motion-v'
import { t } from '../content/i18n'

const filter = `sketch-${useId()}`

type Stroke = { d: string; delay: number; dur?: number; kind?: 'under' | 'faint' | 'red' }
const strokes: Stroke[] = [
	{
		d: 'M8 74 C20 68 30 70 40 74 C52 79 60 70 72 72 C84 75 92 78 104 73 M196 73 C208 68 218 76 230 74 C244 71 250 68 262 73 C274 78 286 70 298 72 C304 73 309 75 312 74',
		delay: 0,
		dur: 0.9,
	},
	{ d: 'M14 78 C30 75 44 80 58 77 M232 79 C250 76 270 80 290 77', delay: 0.5, kind: 'faint' },
	{
		d: 'M104 73 C112 66 118 56 124 46 C128 40 131 38 136 44 L142 50 C148 38 155 26 162 20 C166 17 169 18 172 24 C180 38 188 56 196 73',
		delay: 0.8,
		dur: 0.9,
	},
	{ d: 'M124 50 C128 58 130 64 128 72 M162 26 C160 40 164 56 170 72', delay: 1.5, kind: 'faint' },
	{
		d: 'M106 80 Q150 77 198 81 Q214 92 236 100 Q246 124 258 148 Q252 176 250 196 Q230 218 214 240 Q182 244 150 250 Q124 240 98 234 Q86 212 70 194 Q72 166 62 140 Q76 120 84 102 Q96 90 106 80',
		delay: 1.6,
		dur: 1.4,
		kind: 'under',
	},
	{ d: 'M86 106 L68 142 M252 150 L246 194 M150 246 L212 236', delay: 2.4, kind: 'faint' },
	{
		d: 'M214 106 L200 120 M234 124 L212 146 M244 156 L218 182 M240 188 L216 212 M220 222 L204 238',
		delay: 2.6,
		kind: 'faint',
	},
	{
		d: 'M30 100 C34 97 38 97 42 100 M262 96 C266 93 270 93 274 96 M38 126 C41 124 44 124 47 126',
		delay: 2.8,
		kind: 'faint',
	},
	{
		d: 'M272 206 C280 198 294 198 302 206 C294 214 280 214 272 206 Z M272 206 L262 199 L263 213 Z',
		delay: 3,
		kind: 'faint',
	},
	{ d: 'M100 28 C118 14 138 12 154 22', delay: 3.2, kind: 'red' },
	{ d: 'M154 22 L143 21 M154 22 L150 12', delay: 3.6, kind: 'red' },
]
const view = { once: true, margin: '0px 0px -15% 0px' as const }
</script>

<template>
	<svg viewBox="0 0 320 260" role="img" :aria-label="t.icebergLabel">
		<defs>
			<filter :id="filter" x="-5%" y="-5%" width="110%" height="110%">
				<feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3" />
				<feDisplacementMap in="SourceGraphic" scale="3" />
			</filter>
		</defs>
		<g :filter="`url(#${filter})`">
			<motion.path
				v-for="s in strokes"
				:key="s.d"
				:d="s.d"
				:class="s.kind"
				:initial="{ pathLength: 0 }"
				:while-in-view="{ pathLength: 1 }"
				:in-view-options="view"
				:transition="{ duration: s.dur ?? 0.5, delay: s.delay, ease: 'easeInOut' }"
			/>
		</g>
		<motion.text
			x="4"
			y="34"
			class="red-text"
			:initial="{ opacity: 0 }"
			:while-in-view="{ opacity: 1 }"
			:in-view-options="view"
			:transition="{ delay: 3, duration: 0.4 }"
		>
			{{ t.youAreHere }}
		</motion.text>
		<motion.text
			x="158"
			y="166"
			text-anchor="middle"
			:initial="{ opacity: 0 }"
			:while-in-view="{ opacity: 1 }"
			:in-view-options="view"
			:transition="{ delay: 2.4, duration: 0.5 }"
		>
			{{ t.everythingElse }}
		</motion.text>
	</svg>
</template>

<style scoped lang="scss">
svg {
	display: block;
	overflow: visible;
}

path {
	fill: none;
	stroke: var(--ink);
	stroke-width: 2.4;
	stroke-linecap: round;
	stroke-linejoin: round;

	&.under {
		stroke-width: 2.2;
		opacity: 0.6;
	}

	&.faint {
		stroke-width: 1.3;
		opacity: 0.4;
	}

	&.red {
		stroke: var(--red);
		stroke-width: 2;
	}
}

text {
	font-family: var(--hand);
	font-size: 26px;
	fill: var(--ink);
}

.red-text {
	font-size: 22px;
	fill: var(--red);
}
</style>
