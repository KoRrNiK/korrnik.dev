<script setup lang="ts">
import { useId } from 'vue'
import { motion } from 'motion-v'

withDefaults(defineProps<{ paths: string[]; viewBox?: string; delay?: number; rough?: boolean }>(), {
	viewBox: '0 0 40 40',
	delay: 0,
	rough: false,
})
const filter = `rough-${useId()}`
const view = { once: true, margin: '0px 0px -10% 0px' as const }
</script>

<template>
	<svg class="scribble" :viewBox="viewBox" aria-hidden="true">
		<filter v-if="rough" :id="filter" x="-20%" y="-20%" width="140%" height="140%">
			<feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="5" />
			<feDisplacementMap in="SourceGraphic" scale="1.6" />
		</filter>
		<motion.path
			:filter="rough ? `url(#${filter})` : undefined"
			v-for="(d, i) in paths"
			:key="i"
			:d="d"
			:initial="{ pathLength: 0 }"
			:while-in-view="{ pathLength: 1 }"
			:in-view-options="view"
			:transition="{ duration: 0.45, delay: delay + i * 0.25, ease: 'easeInOut' }"
		/>
	</svg>
</template>

<style scoped lang="scss">
.scribble {
	display: inline-block;
	overflow: visible;
}

path {
	fill: none;
	stroke: currentColor;
	stroke-width: 2.2;
	stroke-linecap: round;
	stroke-linejoin: round;
}
</style>
