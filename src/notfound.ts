import '@fontsource/kalam/latin-400.css'
import '@fontsource/kalam/latin-ext-400.css'
import '@fontsource/caveat/latin-700.css'
import '@fontsource/caveat/latin-ext-700.css'
import './styles/main.scss'
import './styles/notfound.scss'
import { readMode, resolveTheme } from './lib/sun'

document.documentElement.dataset.theme = resolveTheme(readMode())

const path = document.getElementById('path')
if (path) path.textContent = decodeURIComponent(location.pathname)
