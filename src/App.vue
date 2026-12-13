<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import { MotionConfig } from 'motion-v'
import DeskShader from './components/DeskShader.vue'
import NotebookPage from './components/NotebookPage.vue'
import PenHint from './components/PenHint.vue'
import ProjectPage from './components/ProjectPage.vue'
import Tabs from './components/Tabs.vue'
import { t } from './content/i18n'
import { useFontsReady } from './lib/fonts'
import { useProjectRoute } from './lib/route'

const ready = useFontsReady()
const book = ref<HTMLElement | null>(null)
const projectPage = ref<InstanceType<typeof ProjectPage> | null>(null)
const { current, shown } = useProjectRoute(book, () => projectPage.value?.focus())

watchEffect(() => {
	document.querySelector('meta[name="description"]')?.setAttribute('content', t.value.description)
})
</script>

<template>
	<MotionConfig reduced-motion="user">
		<DeskShader />
		<div v-if="ready" class="desk">
			<div ref="book" class="book">
				<Tabs />
				<ProjectPage v-if="shown" :key="shown.id" ref="projectPage" :category="shown" :open="!!current" />
				<NotebookPage :turned="!!current" />
				<!-- outside the clipped paper, otherwise the growing cut slides out from under the cursor -->
				<div v-if="!current" class="dog-zone" aria-hidden="true"></div>
			</div>
			<PenHint />
		</div>
	</MotionConfig>
</template>

<style scoped lang="scss">
@use './styles/tokens' as *;

.desk {
	position: relative;
	z-index: 1;
	padding: 56px 24px 80px;
	isolation: isolate;
	overflow-x: clip;

	@include tablet {
		padding-top: 64px;
	}

	@include mobile {
		padding: 52px 8px 40px;
	}
}

.book {
	position: relative;
	max-width: 1040px;
	margin: 0 auto;
	perspective: 2600px;
	perspective-origin: 50% 450px;
	filter: drop-shadow(0 20px 26px var(--shadow));

	&:has(.dog-zone:hover) {
		--dog: 140px;

		:deep(.corner span) {
			opacity: 1;
			transition-delay: 0.25s;
		}
	}
}

.dog-zone {
	position: absolute;
	right: 0;
	bottom: 0;
	width: 140px;
	height: 140px;
	z-index: 4;
}
</style>
