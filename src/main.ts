import '@fontsource/kalam/latin-400.css'
import '@fontsource/kalam/latin-ext-400.css'
import '@fontsource/kalam/latin-700.css'
import '@fontsource/kalam/latin-ext-700.css'
import '@fontsource/caveat/latin-400.css'
import '@fontsource/caveat/latin-ext-400.css'
import '@fontsource/caveat/latin-700.css'
import '@fontsource/caveat/latin-ext-700.css'
import './styles/main.scss'
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')

console.log(
	'%cpsst. reading the console? the cat already reviewed this code. verdict: needs more treats.',
	'font: 14px Caveat, cursive; color: #c8302a',
)
