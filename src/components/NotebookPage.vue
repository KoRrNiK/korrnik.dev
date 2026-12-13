<script setup lang="ts">
import { motion } from 'motion-v'
import Cat from './Cat.vue'
import Coffee from './Coffee.vue'
import Doodle from './Doodle.vue'
import Iceberg from './Iceberg.vue'
import PageTitle from './PageTitle.vue'
import ProjectList from './ProjectList.vue'
import Scribble from './Scribble.vue'
import { socials, t } from '../content/i18n'
import { reveal, written } from '../lib/motion'

defineProps<{ turned: boolean }>()

const flip = { duration: 0.8, ease: [0.45, 0.05, 0.25, 1] as const }
const arrow = ['M4 10 C22 4 40 8 44 20 C46 26 44 32 40 36', 'M40 36 L37 27 M40 36 L48 31']
const cookie = [
	'M30 6 C22 2 10 4 6 14 C2 24 8 36 20 37 C30 38 37 31 37 22 C33 24 28 22 28 17 C24 17 22 13 24 10 C27 10 30 8 30 6 Z',
	'M14 16 L15 17 M18 26 L19 27 M27 29 L28 30 M11 25 L12 26',
]
</script>

<template>
	<motion.main
		class="sheet paper"
		:initial="false"
		:animate="{ rotateY: turned ? -105 : 0 }"
		:transition="flip"
		:inert="turned || undefined"
	>
		<div class="holes" aria-hidden="true"></div>
		<Coffee />
		<Doodle />

		<PageTitle />
		<ProjectList />

		<section class="split" aria-labelledby="rest">
			<div>
				<motion.h2 id="rest" class="heading" v-bind="written()">{{ t.restTitle }}</motion.h2>
				<motion.div v-bind="reveal(0.2)">
					<p>{{ t.restText }}</p>
					<ul class="plain">
						<li v-for="item in t.rest" :key="item">{{ item }}</li>
					</ul>
				</motion.div>
			</div>
			<Iceberg />
		</section>

		<section class="split review" aria-labelledby="review">
			<Cat />
			<div>
				<motion.h2 id="review" class="heading" v-bind="written()">{{ t.reviewTitle }}</motion.h2>
				<motion.div v-bind="reveal(0.2)">
					<p>{{ t.review[0] }} <span class="zero">0</span>.</p>
					<p>{{ t.review[1] }}</p>
					<p class="red">{{ t.review[2] }}</p>
				</motion.div>
			</div>
		</section>

		<section aria-labelledby="find">
			<motion.h2 id="find" class="heading" v-bind="written()">
				{{ t.findTitle }}
				<Scribble class="arrow" view-box="0 0 60 40" :delay="0.6" :paths="arrow" />
			</motion.h2>
			<motion.ul class="links" v-bind="reveal(0.2)">
				<li v-for="s in socials" :key="s.label">
					<a :href="s.href" rel="me noopener">{{ s.label }}</a>
				</li>
			</motion.ul>
		</section>

		<motion.footer class="ps muted" v-bind="reveal()">
			<p>
				{{ t.ps }}
				<Scribble class="cookie" :paths="cookie" />
			</p>
			<p>{{ t.psPrefs }}</p>
		</motion.footer>

		<span class="page-no hand" aria-hidden="true">{{ t.page }}</span>
		<div class="corner" aria-hidden="true">
			<span>{{ t.cornerNote }}</span>
		</div>
	</motion.main>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;

.paper {
	transform-origin: left center;
	backface-visibility: hidden;
	clip-path: polygon(0 0, 100% 0, 100% calc(100% - var(--dog)), calc(100% - var(--dog)) 100%, 0 100%);
	transition: --dog 0.35s $ease-out;

	@include reduced-motion {
		transition: none;
	}
}

section {
	margin-top: $line * 2;
}

.split {
	display: flex;
	flex-wrap: wrap;
	gap: $line 40px;
	align-items: flex-start;

	> div {
		flex: 1 1 360px;
	}

	> svg {
		flex: none;
		width: auto;
		max-width: 100%;
		height: $line * 8;
	}
}

.plain {
	margin: 0;
	padding-left: 24px;
}

.review {
	align-items: center;

	> :deep(.cat) {
		flex: none;
	}
}

.zero {
	color: var(--red);
	font-weight: 700;
}

.arrow {
	width: 54px;
	height: 36px;
	vertical-align: middle;
	margin-left: 6px;
	color: var(--red);
}

.links {
	list-style: none;
	margin: 0;
	padding: 0;
	display: flex;
	flex-wrap: wrap;
	gap: 0 22px;
}

.ps {
	margin-top: $line * 2;
}

.cookie {
	width: 26px;
	height: 26px;
	vertical-align: -6px;
	margin-left: 4px;
	color: var(--muted);
}

.page-no {
	position: absolute;
	right: 96px;
	bottom: 17px;
	line-height: $line;
	color: var(--muted);

	@include mobile {
		right: 64px;
	}
}

.corner {
	position: absolute;
	right: 0;
	bottom: 0;
	width: var(--dog);
	height: var(--dog);
	background: linear-gradient(315deg, transparent 50%, var(--fold) 50%);
	filter: drop-shadow(-2px -2px 3px rgba(0, 0, 0, 0.18));
	z-index: 3;

	span {
		position: absolute;
		left: -8px;
		top: 43px;
		width: 120px;
		font-family: var(--hand);
		font-size: 16px;
		line-height: 17px;
		text-align: center;
		color: var(--muted);
		white-space: nowrap;
		rotate: -45deg;
		opacity: 0;
		transition: opacity 0.2s;
	}
}
</style>
