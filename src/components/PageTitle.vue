<script setup lang="ts">
import { computed } from 'vue'
import { motion } from 'motion-v'
import Scribble from './Scribble.vue'
import { t } from '../content/i18n'
import { lang } from '../lib/prefs'
import { intro, titleClip } from '../lib/motion'

const issue = String(new Date().getFullYear()).slice(-2)

const today = computed(() =>
	new Intl.DateTimeFormat(lang.value, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()),
)

const star = [
	'M20 4 L24.5 15 L36 16 L27 23.5 L30.5 35.5 L20 28.5 L9.5 35 L13 23 L4 15.5 L15.5 15.5 L20.5 3',
	'M37 3 L34 8 M40 11 L35 12',
]
</script>

<template>
	<motion.header class="top hand muted" v-bind="intro(0.1)">
		<span>{{ t.notebook }} {{ issue }}</span>
		<span>
			{{ t.date }} <u>{{ today }}</u>
		</span>
		<span>{{ t.ifFound }}</span>
	</motion.header>

	<h1>
		<motion.span
			class="title"
			:initial="{ clipPath: titleClip.from }"
			:animate="{ clipPath: titleClip.to }"
			:transition="{ duration: 1.1, delay: 0.35, ease: 'easeInOut' }"
			>korrnik</motion.span
		>
		<motion.span
			class="tld"
			:initial="{ opacity: 0, y: 12, rotate: -10 }"
			:animate="{ opacity: 1, y: 0, rotate: 0 }"
			:transition="{ type: 'spring', stiffness: 380, damping: 14, delay: 1.35 }"
			>.dev</motion.span
		>
		<Scribble class="star" :delay="1.7" rough :paths="star" />
	</h1>

	<motion.p class="lead" v-bind="intro(1)">
		{{ t.intro[0] }}
		<motion.span
			class="hl"
			:initial="{ backgroundSize: '0% 100%' }"
			:animate="{ backgroundSize: '100% 100%' }"
			:transition="{ duration: 0.7, delay: 1.7, ease: 'easeOut' }"
			>{{ t.intro[1] }}</motion.span>{{ t.intro[2] }}
	</motion.p>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;

.top {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	gap: 0 16px;

	u {
		text-decoration: none;
		border-bottom: 1px solid currentColor;
	}

	@include mobile {
		> * {
			height: $line;
		}
	}
}

h1 {
	display: flex;
	align-items: baseline;
	height: $line * 3;
	margin: $line 0 0;
	font-family: var(--hand);
	font-weight: 700;
	font-size: 136px;
	line-height: $line * 3;
	rotate: -2deg;
	transform-origin: left;

	@include mobile {
		height: $line * 2;
		font-size: 76px;
		line-height: $line * 2;
	}
}

.title {
	display: inline-block;
}

.tld {
	display: inline-block;
	margin-left: 4px;
	font-size: 0.5em;
	color: var(--red);
	transform-origin: left bottom;
}

.star {
	width: 40px;
	height: 40px;
	align-self: flex-start;
	margin: 8px 0 0 8px;
	color: var(--ink);
	rotate: 12deg;
	opacity: 0.8;
}

.lead {
	max-width: 640px;
	margin-top: $line;
}

.hl {
	padding: 0 4px;
	background-image: linear-gradient(var(--hl), var(--hl));
	background-repeat: no-repeat;
	color: var(--hl-ink);
	-webkit-box-decoration-break: clone;
	box-decoration-break: clone;
}
</style>
