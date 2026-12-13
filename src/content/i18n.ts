import { computed } from 'vue'
import { lang, type Lang } from '../lib/prefs'

const gh = 'https://github.com/KoRrNiK'

const en = {
	description: 'korrnik - developer from Poland. Games, mods and the web.',
	notebook: 'notebook no. 26',
	date: 'date:',
	page: 'p. 1',
	page2: 'p. 2',
	backToPage: '← back to page 1',
	openLive: 'open it →',
	openRepo: 'code on GitHub',
	cornerNote: 'nothing on the back',
	ifFound: 'if found, do not return',
	settings: 'Page settings',
	toDark: 'Switch to dark theme',
	toLight: 'Switch to light theme',
	toAuto: 'Switch to automatic theme (system and time of day)',
	pen: 'Draw on the page (Esc to stop)',
	clear: 'Erase drawings',
	penHint: 'pen is on: draw anywhere on the page',
	intro: [
		'developer, Poland. I build things for games and the web. Notes to self:',
		'fundamentals still matter',
		'. AI is a tool, not a replacement. Write that on the wall.',
	],
	madeTitle: 'things I made',
	madeNote: '(the public ones)',
	todo: 'finish the other 40 projects',
	todoLater: 'later. definitely later.',
	restTitle: "where's the rest?",
	restText: "not everything is public. it's in private repos, mostly. also:",
	rest: ['localhost:3000 (forever)', 'final_v3_REAL.zip', 'New folder (3)', '// TODO: fix later'],
	icebergLabel: 'Pen sketch of an iceberg: the public repos are the small tip, everything else is under water',
	youAreHere: 'you are here',
	everythingElse: 'everything else',
	reviewTitle: 'code review',
	review: [
		'reviewer: the cat. head of code review. PRs approved so far:',
		'reasons given: none. reasons needed: none.',
		'remember to buy food before the next review!!',
	],
	catCaption: 'the boss (click)',
	catButton: 'Pet the cat',
	catLines: ['mrrp.', 'PR rejected.', 'no.', 'feed me, then we talk.', 'LGTM (lies)'],
	catDrawnLines: [
		'hey! no drawing on me.',
		'is that supposed to be me?',
		'I am not a whiteboard.',
		'art critic says: 2/10.',
	],
	findTitle: 'find me',
	ps: 'P.S. no cookies, no analytics, no trackers on this page. the cat ate the only cookie. it was a good cookie.',
	psPrefs: 'your theme and language choice stays in your own browser.',
}

type Messages = typeof en

const pl: Messages = {
	description: 'korrnik - programista z Polski. Gry, mody i web.',
	notebook: 'zeszyt nr 26',
	date: 'data:',
	page: 's. 1',
	page2: 's. 2',
	backToPage: '← wróć do strony 1',
	openLive: 'otwórz →',
	openRepo: 'kod na GitHubie',
	cornerNote: 'z tyłu pusto',
	ifFound: 'w razie znalezienia nie oddawać',
	settings: 'Ustawienia strony',
	toDark: 'Przełącz na ciemny motyw',
	toLight: 'Przełącz na jasny motyw',
	toAuto: 'Przełącz na motyw automatyczny (system i pora dnia)',
	pen: 'Rysuj po kartce (Esc kończy)',
	clear: 'Wymaż rysunki',
	penHint: 'długopis włączony: rysuj gdzie chcesz',
	intro: [
		'programista, Polska. Robię rzeczy do gier i do sieci. Notatka dla siebie:',
		'podstawy nadal mają znaczenie',
		'. AI to narzędzie, a nie zastępstwo. Napisać to na ścianie.',
	],
	madeTitle: 'rzeczy, które zrobiłem',
	madeNote: '(te publiczne)',
	todo: 'dokończyć pozostałe 40 projektów',
	todoLater: 'później. na pewno później.',
	restTitle: 'a gdzie reszta?',
	restText: 'nie wszystko jest publiczne. większość leży w prywatnych repo. poza tym:',
	rest: ['localhost:3000 (na zawsze)', 'final_v3_REAL.zip', 'Nowy folder (3)', '// TODO: poprawić później'],
	icebergLabel: 'Szkic góry lodowej: publiczne repo to mały czubek, cała reszta jest pod wodą',
	youAreHere: 'jesteś tutaj',
	everythingElse: 'cała reszta',
	reviewTitle: 'code review',
	review: [
		'recenzent: kot. szef code review. zatwierdzone PR-y:',
		'podane powody: brak. potrzebne powody: brak.',
		'przed następnym review kupić jedzenie!!',
	],
	catCaption: 'szef (kliknij)',
	catButton: 'Pogłaszcz kota',
	catLines: ['mrrp.', 'PR odrzucony.', 'nie.', 'najpierw jedzenie.', 'LGTM (kłamię)'],
	catDrawnLines: ['ej! nie rysuj po mnie.', 'to niby ja?', 'nie jestem tablicą.', 'krytyk sztuki: 2/10.'],
	findTitle: 'gdzie mnie znaleźć',
	ps: 'P.S. zero ciasteczek, zero analityki, zero trackerów. jedyne ciastko zjadł kot. było dobre.',
	psPrefs: 'wybór motywu i języka zostaje tylko w twojej przeglądarce.',
}

const messages: Record<Lang, Messages> = { en, pl }

export const t = computed(() => messages[lang.value])

export const socials = [
	{ label: 'github', href: gh },
	{ label: 'discord', href: 'https://discord.com/users/292279578389643264' },
	{ label: 'x', href: 'https://twitter.com/KoRrNiK1' },
	{ label: 'steam', href: 'https://steamcommunity.com/id/korrnik' },
	{ label: 'twitch', href: 'https://www.twitch.tv/korrnik_' },
	{ label: 'youtube', href: 'https://www.youtube.com/channel/UC_4mFRor64UwzhH5bRQYVmQ' },
]
