import type { Lang } from '../lib/prefs'

type Text = Record<Lang, string>

export type Project = {
	name: string
	tech: string
	year: number
	text: Text
	repo: string
	live?: string
}

export type Category = {
	id: string
	title: Text
	summary: Text
	intro: Text
	items: Project[]
}

const gh = 'https://github.com/KoRrNiK'

export const categories: Category[] = [
	{
		id: 'cs16',
		title: { en: 'game mods for CS 1.6', pl: 'mody do CS 1.6' },
		summary: {
			en: 'plugins + mods, mostly AMXX. BaseBuilder is the loud one. people still argue on it.',
			pl: 'pluginy i mody, głównie AMXX. BaseBuilder to ten głośny. ludzie do dziś się na nim kłócą.',
		},
		intro: {
			en: 'AMX Mod X plugins for Counter-Strike 1.6, written in Pawn. yes, people still play it.',
			pl: 'pluginy AMX Mod X do Counter-Strike 1.6, pisane w Pawnie. tak, ludzie dalej w to grają.',
		},
		items: [
			{
				name: 'BaseBuilder TURBO',
				tech: 'AMXX / Pawn',
				year: 2021,
				text: {
					en: 'the BaseBuilder mod: builders put up a base out of blocks, zombies try to break in. runs on AMXX 1.8.3, 1.9 and 1.10.',
					pl: 'mod BaseBuilder: budowniczowie stawiają bazę z bloków, zombie próbują się do niej dostać. działa na AMXX 1.8.3, 1.9 i 1.10.',
				},
				repo: `${gh}/BaseBuilder-TURBO`,
			},
			{
				name: 'Easter Egg',
				tech: 'AMXX / Pawn',
				year: 2023,
				text: {
					en: 'killed players drop easter eggs you can pick up. top 10 collectors under /top10jajek, saved with fVault, drop chance set by a cvar.',
					pl: 'z zabitych graczy wypadają jajka wielkanocne do zebrania. top 10 zbieraczy pod /top10jajek, zapis w fVault, szansa na drop ustawiana cvarem.',
				},
				repo: `${gh}/easter-egg`,
			},
		],
	},
	{
		id: 'web',
		title: { en: 'web things', pl: 'rzeczy webowe' },
		summary: {
			en: "browser toys. GTA roleplay minigames, rebuilt from scratch. try it, it's free.",
			pl: 'zabawki w przeglądarce. minigierki z GTA RP przepisane od zera. sprawdź, nic nie kosztuje.',
		},
		intro: {
			en: 'things that run in a browser. no install, no account.',
			pl: 'rzeczy, które działają w przeglądarce. bez instalacji, bez konta.',
		},
		items: [
			{
				name: 'FiveCity minigames',
				tech: 'JS / SCSS',
				year: 2022,
				text: {
					en: 'most of the minigames from the FiveCity 2.0 GTA V roleplay server, recreated so you can practice them. works best in Chrome.',
					pl: 'większość minigierek z serwera FiveCity 2.0 (GTA V RP), odtworzonych, żeby można było je trenować. najlepiej działa w Chrome.',
				},
				repo: `${gh}/fivecity_hack`,
				live: 'https://korrnik.github.io/fivecity_hack/',
			},
			{
				name: 'Pox',
				tech: 'SCSS',
				year: 2022,
				text: {
					en: 'a theme for Discord. installs through Powercord, Vizality or the Stylus extension.',
					pl: 'motyw do Discorda. instaluje się przez Powercord, Vizality albo rozszerzenie Stylus.',
				},
				repo: `${gh}/Pox`,
			},
		],
	},
	{
		id: 'rtcw',
		title: { en: 'speedrun tools for RtCW', pl: 'narzędzia speedrunowe do RtCW' },
		summary: {
			en: 'autosplitters and a patch for Return to Castle Wolfenstein. gotta go fast.',
			pl: 'autosplittery i patch do Return to Castle Wolfenstein. szybko, szybciej.',
		},
		intro: {
			en: 'tools for speedrunning Return to Castle Wolfenstein. the small helpers need game patch 1.42d.',
			pl: 'narzędzia do speedrunowania Return to Castle Wolfenstein. małe programy wymagają patcha gry 1.42d.',
		},
		items: [
			{
				name: 'RtCW Speedrun Patch',
				tech: 'C',
				year: 2021,
				text: {
					en: 'a patched 1.45a build: fixed cutscene autosaves, noclip and 16:9 UI, plus a built-in speedometer, FOV slider and FPS option.',
					pl: 'poprawiona wersja 1.45a: naprawione autozapisy przy cutscenkach, noclip i UI w 16:9, do tego wbudowany prędkościomierz, suwak FOV i ustawienie FPS.',
				},
				repo: `${gh}/RtCW-Patch_Speedrun`,
			},
			{
				name: 'Autosplitter',
				tech: 'ASL',
				year: 2021,
				text: {
					en: 'an auto splitter script for LiveSplit, so the timer splits by itself.',
					pl: 'skrypt auto splittera do LiveSplit, żeby timer dzielił czasy sam.',
				},
				repo: `${gh}/rtcw_autosplitter`,
			},
			{
				name: 'Speedometer',
				tech: 'C#',
				year: 2021,
				text: {
					en: 'shows your movement speed and max speed, with its own colors and saved settings.',
					pl: 'pokazuje prędkość ruchu i prędkość maksymalną, z własnymi kolorami i zapisem ustawień.',
				},
				repo: `${gh}/rtcw_speedometer`,
			},
			{
				name: 'FOV Changer',
				tech: 'C#',
				year: 2021,
				text: {
					en: 'changes the field of view without turning on sv_cheats 1.',
					pl: 'zmienia pole widzenia bez włączania sv_cheats 1.',
				},
				repo: `${gh}/rtcw_fov-changer`,
			},
			{
				name: 'Secret & Treasure Info',
				tech: 'C#',
				year: 2021,
				text: {
					en: 'shows how many secrets and treasures a stage has and whether you got them all.',
					pl: 'pokazuje, ile sekretów i skarbów ma etap i czy zebrałeś wszystkie.',
				},
				repo: `${gh}/rtcw_secret-treasure_info`,
			},
		],
	},
]
