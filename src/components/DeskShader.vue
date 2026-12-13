<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { theme } from '../lib/prefs'

const canvas = ref<HTMLCanvasElement | null>(null)

const vertex = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`

const fragment = `
precision mediump float;
uniform vec2 resolution;
uniform vec3 color;
uniform vec2 light;
uniform float strength;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float noise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
	float v = 0.0;
	float a = 0.5;
	for (int i = 0; i < 5; i++) {
		v += a * noise(p);
		p *= 2.0;
		a *= 0.5;
	}
	return v;
}

void main() {
	vec2 uv = gl_FragCoord.xy / resolution;
	vec2 p = gl_FragCoord.xy / 900.0;
	float warp = fbm(p * vec2(2.0, 6.0));
	float grain = fbm(vec2(p.x * 1.2, p.y * 18.0) + warp * 1.8);
	float rings = 0.5 + 0.5 * sin(p.y * 46.0 + grain * 7.0);
	float wood = mix(grain, rings, 0.22);
	vec3 col = color * (0.82 + wood * 0.34);
	vec2 d = (uv - light) * vec2(resolution.x / resolution.y, 1.0);
	col += color * strength * exp(-dot(d, d) * 2.6);
	col *= 1.0 - 0.38 * pow(length(uv - 0.5), 1.8);
	col += (hash(gl_FragCoord.xy) - 0.5) * 0.02;
	gl_FragColor = vec4(col, 1.0);
}
`

let gl: WebGLRenderingContext | null = null
let uniforms: Record<'resolution' | 'color' | 'light' | 'strength', WebGLUniformLocation | null> | null = null
let frame = 0
const target = { x: 0.5, y: 0.75 }
const light = { ...target }
const still = matchMedia('(prefers-reduced-motion: reduce)').matches

const readColor = (): [number, number, number] => {
	const hex = getComputedStyle(document.documentElement).getPropertyValue('--desk').trim().replace('#', '')
	const n = Number.parseInt(hex.length === 3 ? [...hex].map((c) => c + c).join('') : hex, 16)
	return Number.isNaN(n) ? [0.23, 0.23, 0.21] : [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

const compile = (type: number, source: string) => {
	if (!gl) return null
	const shader = gl.createShader(type)
	if (!shader) return null
	gl.shaderSource(shader, source)
	gl.compileShader(shader)
	return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
}

const draw = () => {
	frame = 0
	const c = canvas.value
	if (!gl || !uniforms || !c) return
	const w = Math.round(c.clientWidth)
	const h = Math.round(c.clientHeight)
	if (c.width !== w || c.height !== h) {
		c.width = w
		c.height = h
		gl.viewport(0, 0, w, h)
	}
	light.x += (target.x - light.x) * 0.08
	light.y += (target.y - light.y) * 0.08
	gl.uniform2f(uniforms.resolution, w, h)
	gl.uniform3f(uniforms.color, ...readColor())
	gl.uniform2f(uniforms.light, light.x, light.y)
	gl.uniform1f(uniforms.strength, theme.value === 'dark' ? 0.9 : 0.35)
	gl.drawArrays(gl.TRIANGLES, 0, 3)
	if (Math.abs(target.x - light.x) + Math.abs(target.y - light.y) > 0.001) schedule()
}

const schedule = () => {
	if (!frame) frame = requestAnimationFrame(draw)
}

const onPointer = (e: PointerEvent) => {
	target.x = e.clientX / window.innerWidth
	target.y = 1 - e.clientY / window.innerHeight
	schedule()
}

onMounted(() => {
	gl = canvas.value?.getContext('webgl', { antialias: false, alpha: false }) ?? null
	if (!gl) return
	const vs = compile(gl.VERTEX_SHADER, vertex)
	const fs = compile(gl.FRAGMENT_SHADER, fragment)
	const program = gl.createProgram()
	if (!vs || !fs || !program) return
	gl.attachShader(program, vs)
	gl.attachShader(program, fs)
	gl.linkProgram(program)
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
	gl.useProgram(program)

	gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
	const position = gl.getAttribLocation(program, 'position')
	gl.enableVertexAttribArray(position)
	gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

	uniforms = {
		resolution: gl.getUniformLocation(program, 'resolution'),
		color: gl.getUniformLocation(program, 'color'),
		light: gl.getUniformLocation(program, 'light'),
		strength: gl.getUniformLocation(program, 'strength'),
	}

	window.addEventListener('resize', schedule)
	if (!still) window.addEventListener('pointermove', onPointer, { passive: true })
	canvas.value?.classList.add('on')
	schedule()
})

watch(theme, schedule, { flush: 'post' })

onBeforeUnmount(() => {
	cancelAnimationFrame(frame)
	window.removeEventListener('resize', schedule)
	window.removeEventListener('pointermove', onPointer)
})
</script>

<template>
	<canvas ref="canvas" class="desk-shader" aria-hidden="true" />
</template>

<style scoped lang="scss">
.desk-shader {
	position: fixed;
	inset: 0;
	width: 100%;
	height: 100%;
	z-index: 0;
	opacity: 0;
	transition: opacity 0.6s;
	pointer-events: none;

	&.on {
		opacity: 1;
	}
}
</style>
