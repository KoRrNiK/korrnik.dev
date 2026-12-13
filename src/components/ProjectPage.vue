<script setup lang="ts">
import { ref } from 'vue'
import { motion } from 'motion-v'
import type { Category } from '../content/projects'
import { lang } from '../lib/prefs'
import { t } from '../content/i18n'

defineProps<{ category: Category; open: boolean }>()

const root = ref<HTMLElement | null>(null)
defineExpose({ focus: () => root.value?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true }) })

const enter = (delay: number) => ({
	initial: { opacity: 0, x: 18 },
	animate: { opacity: 1, x: 0 },
	transition: { duration: 0.5, delay, ease: [0.2, 0.7, 0.2, 1] as const },
})
</script>

<template>
	<article ref="root" class="sheet page" :aria-labelledby="`page-${category.id}`" :inert="!open || undefined">
		<div class="holes" aria-hidden="true"></div>

		<header class="top hand">
			<a href="#" class="back">{{ t.backToPage }}</a>
			<span class="muted">{{ t.page2 }}</span>
		</header>

		<motion.h2 :id="`page-${category.id}`" class="heading" tabindex="-1" v-bind="enter(0.45)">
			{{ category.title[lang] }}
		</motion.h2>
		<motion.p class="intro" v-bind="enter(0.55)">{{ category.intro[lang] }}</motion.p>

		<ol class="items">
			<motion.li v-for="(p, i) in category.items" :key="p.repo" v-bind="enter(0.65 + i * 0.1)">
				<h3>
					{{ p.name }} <span class="meta">{{ p.tech }} · {{ p.year }}</span>
				</h3>
				<p>{{ p.text[lang] }}</p>
				<p class="links hand">
					<a v-if="p.live" :href="p.live" rel="noopener">{{ t.openLive }}</a>
					<a :href="p.repo" rel="noopener">{{ t.openRepo }}</a>
				</p>
			</motion.li>
		</ol>
	</article>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;

.page {
	position: absolute;
	inset: 0;
	overflow: hidden;
}

.top {
	display: flex;
	justify-content: space-between;
	gap: 16px;
}

.back {
	text-decoration: none;

	&:hover {
		text-decoration: underline wavy 1px;
	}
}

.heading {
	margin-top: $line * 2;
	outline: none;
}

.intro {
	max-width: 640px;
}

.items {
	list-style: none;
	margin: $line * 2 0 0;
	padding: 0 0 0 48px;
	display: flex;
	flex-direction: column;
	gap: $line;
	counter-reset: item;

	li {
		position: relative;
		counter-increment: item;

		&::before {
			content: counter(item) '.';
			position: absolute;
			left: 0;
			top: 0;
			translate: -48px 0;
			font-family: var(--hand);
			font-size: 28px;
			line-height: $line;
			color: var(--red);
		}
	}

	@include mobile {
		padding-left: $line;

		li::before {
			font-size: 24px;
			translate: -$line 0;
		}
	}
}

h3 {
	margin: 0;
	font-size: 24px;
	line-height: $line;

	@include mobile {
		font-size: 21px;
	}
}

.meta {
	margin-left: 8px;
	font-size: 17px;
	font-weight: 400;
	line-height: 1;
	color: var(--muted);
}

p {
	max-width: 680px;
}

.links {
	display: flex;
	flex-wrap: wrap;
	gap: 0 24px;
}
</style>
