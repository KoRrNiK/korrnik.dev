<script setup lang="ts">
import { AnimatePresence, motion } from 'motion-v'
import { computed } from 'vue'
import { lang, nextThemeMode, setLang, setThemeMode, themeMode, type Lang } from '../lib/prefs'
import { t } from '../content/i18n'
import { clearStrokes, pen, strokes, togglePen } from '../lib/doodle'

const langs: Lang[] = ['pl', 'en']

const themeLabel = computed(() => {
	const next = nextThemeMode()
	return next === 'auto' ? t.value.toAuto : next === 'dark' ? t.value.toDark : t.value.toLight
})

const cycleTheme = (e: MouseEvent) => {
	const r = (e.currentTarget as HTMLElement).getBoundingClientRect()
	const from =
		e.clientX || e.clientY ? { x: e.clientX, y: e.clientY } : { x: r.left + r.width / 2, y: r.top + r.height / 2 }
	setThemeMode(nextThemeMode(), from)
}
</script>

<template>
	<nav class="tabs" :aria-label="t.settings">
		<div class="stack">
			<button
				v-for="l in langs"
				:key="l"
				type="button"
				class="tab"
				:class="[l, { on: lang === l }]"
				:lang="l"
				:aria-pressed="lang === l"
				@click="setLang(l)"
			>
				{{ l.toUpperCase() }}
			</button>

			<button type="button" class="tab theme on" :aria-label="themeLabel" :title="themeLabel" @click="cycleTheme">
				<AnimatePresence mode="wait" :initial="false">
					<motion.svg
						:key="themeMode"
						viewBox="0 0 32 32"
						aria-hidden="true"
						:initial="{ rotate: -90, scale: 0.3, opacity: 0 }"
						:animate="{ rotate: 0, scale: 1, opacity: 1 }"
						:exit="{ rotate: 90, scale: 0.3, opacity: 0 }"
						:transition="{ duration: 0.22 }"
					>
						<g v-if="themeMode === 'auto'">
							<circle cx="16" cy="16" r="10" />
							<path d="M16 6 V26 M16 10 L21 7.5 M16 15 L25 10.5 M16 20 L25.5 15.5 M16 25 L22.5 21.5" />
						</g>
						<path
							v-else-if="themeMode === 'dark'"
							d="M21 5 C 12 6, 8 16, 13 23 C 17 28, 24 27, 27 22 C 20 23, 15 17, 17 11 C 18 8, 19 6, 21 5 Z"
						/>
						<g v-else>
							<circle cx="16" cy="16" r="5.5" />
							<path
								d="M16 3 V7 M16 25 V29 M3 16 H7 M25 16 H29 M7 7 L9.5 9.5 M22.5 22.5 L25 25 M25 7 L22.5 9.5 M9.5 22.5 L7 25"
							/>
						</g>
					</motion.svg>
				</AnimatePresence>
			</button>

			<button
				type="button"
				class="tab pen"
				:class="{ on: pen }"
				:aria-pressed="pen"
				:aria-label="t.pen"
				:title="t.pen"
				@click="togglePen"
			>
				<svg viewBox="0 0 32 32" aria-hidden="true">
					<path d="M6 26 L8 19 L21 6 L26 11 L13 24 Z M18 9 L23 14 M6 26 L13 24" />
				</svg>
			</button>

			<AnimatePresence>
				<motion.button
					v-if="strokes.length"
					type="button"
					class="tab erase on"
					:aria-label="t.clear"
					:title="t.clear"
					:initial="{ opacity: 0 }"
					:animate="{ opacity: 1 }"
					:exit="{ opacity: 0 }"
					@click="clearStrokes"
				>
					<svg viewBox="0 0 32 32" aria-hidden="true">
						<path d="M5 21 L16 10 L25 19 L18 26 H10 Z M11 15 L20 24 M14 26 H27" />
					</svg>
				</motion.button>
			</AnimatePresence>
		</div>
	</nav>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;

.tabs {
	position: absolute;
	top: 0;
	bottom: 0;
	left: 100%;
	width: 72px;
	z-index: -1;

	@include tablet {
		left: auto;
		right: 14px;
		top: auto;
		bottom: 100%;
		width: auto;
	}
}

.stack {
	position: sticky;
	top: 64px;
	margin-top: $line * 3;
	display: flex;
	flex-direction: column;
	gap: 8px;

	@include tablet {
		position: static;
		margin: 0;
		flex-direction: row;
		gap: 6px;
	}
}

.tab {
	display: grid;
	place-items: center;
	width: 64px;
	height: 50px;
	margin-left: -16px;
	padding: 0 0 0 16px;
	border: 0;
	border-radius: 0 12px 12px 0;
	background: var(--c);
	color: #1b1b1f;
	font: 700 25px/1 var(--hand);
	box-shadow: 2px 3px 0 rgba(0, 0, 0, 0.2);
	transform: translateX(-12px);
	transition:
		transform 0.25s $ease-out,
		filter 0.25s;
	cursor: pointer;

	&:not(.on) {
		filter: saturate(0.5) brightness(0.9);
	}

	&.on,
	&:hover,
	&:focus-visible {
		transform: translateX(0);
		filter: none;
	}

	@include tablet {
		width: 50px;
		height: 48px;
		margin: 0 0 -14px;
		padding: 0 0 14px;
		border-radius: 12px 12px 0 0;
		box-shadow: 2px -2px 0 rgba(0, 0, 0, 0.15);
		transform: translateY(10px);

		&.on,
		&:hover,
		&:focus-visible {
			transform: translateY(0);
		}
	}
}

.pl {
	--c: #f29486;
}

.en {
	--c: #8fb6f2;
}

.theme {
	--c: #f5cf5a;
}

.pen {
	--c: #95d1a7;
}

.erase {
	--c: #ddd8ca;
}

svg {
	width: 26px;
	height: 26px;
	overflow: visible;

	path,
	circle {
		fill: none;
		stroke: #1b1b1f;
		stroke-width: 2.2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}
}
</style>
