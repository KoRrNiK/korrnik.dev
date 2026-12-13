<script setup lang="ts">
import { motion } from 'motion-v'
import { categories } from '../content/projects'
import { t } from '../content/i18n'
import { lang } from '../lib/prefs'
import { inView, reveal, written } from '../lib/motion'
</script>

<template>
	<section aria-labelledby="made">
		<motion.h2 id="made" class="heading" v-bind="written()">
			{{ t.madeTitle }} <span class="note">{{ t.madeNote }}</span>
		</motion.h2>

		<ul class="todo">
			<motion.li v-for="(c, i) in categories" :key="c.id" v-bind="reveal(i * 0.15)">
				<svg class="box" viewBox="0 0 40 40" aria-hidden="true">
					<rect x="5" y="5" width="30" height="30" />
					<motion.path
						class="tick"
						d="M10 20 L18 28 L34 4"
						:initial="{ pathLength: 0 }"
						:while-in-view="{ pathLength: 1 }"
						:in-view-options="inView"
						:transition="{ duration: 0.35, delay: 0.35 + i * 0.15, ease: 'easeOut' }"
					/>
				</svg>
				<div>
					<a :href="`#${c.id}`" class="project"
						>{{ c.title[lang] }}<span class="more" aria-hidden="true"> →</span></a
					><br />{{ c.summary[lang] }}
				</div>
			</motion.li>

			<motion.li class="muted" v-bind="reveal(0.45)">
				<svg class="box" viewBox="0 0 40 40" aria-hidden="true">
					<rect x="5" y="5" width="30" height="30" />
				</svg>
				<div>
					<span class="strike">
						{{ t.todo }}
						<motion.span
							class="line"
							aria-hidden="true"
							:initial="{ scaleX: 0 }"
							:while-in-view="{ scaleX: 1 }"
							:in-view-options="inView"
							:transition="{ duration: 0.5, delay: 0.9, ease: 'easeOut' }"
						/>
					</span>
					<motion.span
						class="later"
						:initial="{ opacity: 0, x: -6 }"
						:while-in-view="{ opacity: 1, x: 0 }"
						:in-view-options="inView"
						:transition="{ duration: 0.4, delay: 1.4 }"
						>{{ t.todoLater }}</motion.span
					>
				</div>
			</motion.li>
		</ul>
	</section>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;

.note {
	font-size: 30px;
	line-height: 1;
	color: var(--red);

	@include mobile {
		display: block;
		font-size: 26px;
		line-height: $line;
	}
}

.todo {
	list-style: none;
	margin: $line 0 0;
	padding: 0;
	display: flex;
	flex-direction: column;
	gap: $line;

	li {
		display: flex;
		gap: 22px;
		align-items: flex-start;

		@include mobile {
			gap: 14px;
		}
	}
}

.box {
	width: $line;
	height: $line;
	flex: none;
	overflow: visible;

	rect {
		fill: none;
		stroke: currentColor;
		stroke-width: 2.5;
	}

	@include mobile {
		width: 28px;
	}
}

.tick {
	fill: none;
	stroke: var(--red);
	stroke-width: 3.5;
	stroke-linecap: round;
	stroke-linejoin: round;
}

.project {
	font-weight: 700;
	font-size: 24px;
	line-height: 1;

	&:hover .more {
		translate: 4px 0;
	}

	@include mobile {
		font-size: 21px;
	}
}

.more {
	display: inline-block;
	color: var(--red);
	transition: translate 0.2s;
}

.strike {
	position: relative;
}

.line {
	position: absolute;
	left: -2px;
	right: -2px;
	top: 52%;
	height: 2px;
	background: currentColor;
	transform-origin: left;
}

.later {
	display: inline-block;
	margin-left: 12px;
	color: var(--red);
}
</style>
