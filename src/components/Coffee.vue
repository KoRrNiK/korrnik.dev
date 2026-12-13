<script setup lang="ts">
import { useId } from 'vue'

const filter = `spill-${useId()}`

const drops = [
	{ cx: 340, cy: 156, rx: 7, ry: 6, r: 0 },
	{ cx: 368, cy: 140, rx: 4.5, ry: 2.4, r: -32 },
	{ cx: 388, cy: 128, rx: 2, ry: 1.8, r: 0 },
	{ cx: 150, cy: 176, rx: 5, ry: 4.2, r: 20 },
	{ cx: 122, cy: 162, rx: 3.6, ry: 1.8, r: 34 },
	{ cx: 104, cy: 152, rx: 1.6, ry: 1.4, r: 0 },
	{ cx: 448, cy: 206, rx: 5.5, ry: 3.2, r: -24 },
	{ cx: 470, cy: 192, rx: 2, ry: 1.8, r: 0 },
	{ cx: 276, cy: 150, rx: 2.4, ry: 2, r: 0 },
]
</script>

<template>
	<svg class="spill" viewBox="0 0 520 300" aria-hidden="true">
		<filter :id="filter" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
			<feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="3" seed="11" result="warp" />
			<feDisplacementMap
				in="SourceGraphic"
				in2="warp"
				scale="26"
				xChannelSelector="R"
				yChannelSelector="G"
				result="shape"
			/>

			<feColorMatrix
				in="shape"
				type="matrix"
				values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.13 0"
				result="body"
			/>

			<feTurbulence type="fractalNoise" baseFrequency="0.009" numOctaves="3" seed="4" result="grain" />
			<feColorMatrix
				in="grain"
				type="matrix"
				values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.38 0 0 0 -0.1"
				result="grainAlpha"
			/>
			<feComposite in="shape" in2="grainAlpha" operator="in" result="mottle" />

			<feMorphology in="shape" operator="erode" radius="7" result="core" />
			<feGaussianBlur in="core" stdDeviation="7" result="coreSoft" />
			<feComposite in="shape" in2="coreSoft" operator="out" result="band" />
			<feColorMatrix
				in="band"
				type="matrix"
				values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.24 0"
				result="edgeBand"
			/>

			<feMorphology in="shape" operator="erode" radius="1.6" result="inner" />
			<feComposite in="shape" in2="inner" operator="out" result="rim" />
			<feGaussianBlur in="rim" stdDeviation="0.7" result="rimSoft" />
			<feColorMatrix
				in="rimSoft"
				type="matrix"
				values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.75 0"
				result="edge"
			/>

			<feMorphology in="shape" operator="erode" radius="16" result="deep" />
			<feMorphology in="shape" operator="erode" radius="17.5" result="deeper" />
			<feComposite in="deep" in2="deeper" operator="out" result="tide" />
			<feGaussianBlur in="tide" stdDeviation="1.2" result="tideSoft" />
			<feColorMatrix
				in="tideSoft"
				type="matrix"
				values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.3 0"
				result="tideLine"
			/>

			<feMerge>
				<feMergeNode in="body" />
				<feMergeNode in="mottle" />
				<feMergeNode in="edgeBand" />
				<feMergeNode in="tideLine" />
				<feMergeNode in="edge" />
			</feMerge>
		</filter>

		<g :filter="`url(#${filter})`">
			<path
				d="M24 300 C20 262 52 236 96 228 C128 222 140 200 176 196 C198 194 206 176 230 172 C256 168 268 186 290 188 C318 190 334 172 362 178 C394 184 400 210 430 222 C458 234 482 262 486 300 Z"
			/>
			<path d="M226 176 C220 160 232 148 246 152 C258 156 256 172 246 178 Z" />
			<ellipse
				v-for="(d, i) in drops"
				:key="i"
				:cx="d.cx"
				:cy="d.cy"
				:rx="d.rx"
				:ry="d.ry"
				:transform="`rotate(${d.r} ${d.cx} ${d.cy})`"
			/>
		</g>
	</svg>

	<svg class="ring" viewBox="0 0 200 200" aria-hidden="true">
		<path d="M104 18 C150 20 184 56 182 102 C180 148 142 182 98 180 C52 178 18 142 20 98 C22 56 56 22 100 20" />
		<path
			class="soft"
			d="M96 26 C140 24 176 58 174 104 C172 146 136 174 96 172 C56 170 26 136 28 96 C30 62 58 30 92 28"
		/>
		<path class="soft" d="M168 150 C172 160 170 170 164 174 C160 166 162 156 168 150 Z" />
	</svg>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;

.spill,
.ring {
	position: absolute;
	overflow: visible;
	z-index: -1;
	pointer-events: none;
}

.spill {
	left: 180px;
	bottom: -24px;
	width: 520px;
	height: 300px;
	mix-blend-mode: var(--spill-blend);

	g {
		fill: var(--coffee);
	}

	@include mobile {
		left: 10px;
		width: 340px;
		height: 196px;
	}
}

.ring {
	right: 48px;
	bottom: 300px;
	width: 190px;
	height: 190px;
	rotate: 18deg;

	path {
		fill: none;
		stroke: var(--stain);
		stroke-width: 3;
		stroke-linecap: round;
	}

	.soft {
		stroke: var(--stain-soft);
		stroke-width: 6;
	}

	@include mobile {
		right: 6px;
		bottom: 420px;
		width: 140px;
		height: 140px;
	}
}
</style>
