<script setup lang="ts">
import { AnimatePresence, motion } from 'motion-v'
import { pen } from '../lib/doodle'
import { t } from '../content/i18n'
</script>

<template>
	<div class="hint-wrap" aria-live="polite">
		<AnimatePresence>
			<motion.p
				v-if="pen"
				class="hint"
				:initial="{ opacity: 0, y: 16, rotate: -2 }"
				:animate="{ opacity: 1, y: 0, rotate: -1 }"
				:exit="{ opacity: 0, y: 16 }"
			>
				{{ t.penHint }}
			</motion.p>
		</AnimatePresence>
	</div>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;

.hint-wrap {
	position: fixed;
	left: 0;
	right: 0;
	bottom: 20px;
	display: flex;
	justify-content: center;
	pointer-events: none;
	z-index: 10;
}

.hint {
	padding: 4px 18px;
	font-family: var(--hand);
	font-size: 24px;
	line-height: $line;
	color: #1b1b1f;
	background: #95d1a7;
	box-shadow: 2px 3px 0 rgba(0, 0, 0, 0.2);
}
</style>
