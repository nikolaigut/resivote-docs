// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import astroD2 from 'astro-d2';

// https://astro.build/config
export default defineConfig({
	redirects: {
		'/guides/so-funktioniert': '/verwaltung/uebersicht',
		'/guides/benutzer': '/verwaltung/uebersicht',
		'/guides/versammlung-erstellen': '/verwaltung/versammlung-erstellen',
		'/guides/abstimmung': '/eigentuemer/versammlung-mit-login',
		'/eigentuemer/versammlung-teilnahme': '/eigentuemer/versammlung-mit-login',
		'/guides/vollmachten': '/eigentuemer/vollmachten',
		'/guides/checkin': '/eigentuemer/checkin',
		'/guides/quorum': '/verwaltung/quorum',
		'/guides/protokoll': '/verwaltung/protokoll',
		'/guides/dokumente': '/eigentuemer/dokumente',
		'/guides/portal': '/eigentuemer/portal',
		'/guides/mitteilungen': '/eigentuemer/mitteilungen',
		'/guides/tickets': '/eigentuemer/tickets',
		'/guides/forum': '/eigentuemer/forum',
		'/guides/benachrichtigungen': '/eigentuemer/benachrichtigungen',
	},
	integrations: [
		starlight({
			title: 'ResiVote Docs',
			logo: {
				src: './src/assets/logo.png',
				replacesTitle: true,
				alt: 'ResiVote Logo',
			},
			customCss: ['./src/styles/custom.css'],
			head: [
				{ tag: 'link', attrs: { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicon-180.png' } },
				{ tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' } },
				{ tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16.png' } },
			],
			locales: {
				root: { label: 'Deutsch', lang: 'de' },
				en: { label: 'English', lang: 'en' },
				fr: { label: 'Français', lang: 'fr' },
				it: { label: 'Italiano', lang: 'it' },
			},
			sidebar: [
				{
					label: 'Handbuch für Eigentümer', translations: { fr: 'Manuel pour les propriétaires', it: 'Manuale per i proprietari', en: 'Owner manual' },
					items: [
						{ label: 'Portal-Dashboard', translations: { fr: 'Tableau de bord du portail', it: 'Dashboard del portale', en: 'Portal dashboard' }, slug: 'eigentuemer/portal' },
						{ label: 'Meine Einheiten & Wertquoten', translations: { fr: 'Mes unités et quotes-parts', it: 'Le mie unità e quote di valore', en: 'My units & value quotas' }, slug: 'eigentuemer/einheiten' },
						{ label: 'Teilnahme mit Login (Portal)', translations: { fr: 'Participer avec login (portail)', it: 'Partecipare con login (portale)', en: 'Taking part with login (portal)' }, slug: 'eigentuemer/versammlung-mit-login' },
						{ label: 'Teilnahme ohne Login (Saal/PIN)', translations: { fr: 'Participer sans login (salle/PIN)', it: 'Partecipare senza login (sala/PIN)', en: 'Taking part without login (hall/PIN)' }, slug: 'eigentuemer/versammlung-ohne-login' },
						{ label: 'Vollmachten erteilen', translations: { fr: 'Donner une procuration', it: 'Conferire procure', en: 'Granting proxies' }, slug: 'eigentuemer/vollmachten' },
						{ label: 'Check-in vor Ort & digital', translations: { fr: 'Check-in sur place et numérique', it: 'Check-in in loco e digitale', en: 'Check-in on site & digital' }, slug: 'eigentuemer/checkin' },
						{ label: 'Dokumente & Jahresakten', translations: { fr: 'Documents et dossiers annuels', it: 'Documenti e atti annuali', en: 'Documents & annual records' }, slug: 'eigentuemer/dokumente' },
						{ label: 'Beiträge & Rechnungen', translations: { fr: 'Contributions et factures', it: 'Contributi e fatture', en: 'Contributions & invoices' }, slug: 'eigentuemer/finanzen' },
						{ label: 'Mitteilungen & Anschlagwand', translations: { fr: 'Communications et panneau d’affichage', it: 'Comunicazioni e bacheca', en: 'Messages & notice board' }, slug: 'eigentuemer/mitteilungen' },
						{ label: 'Service-Tickets & Schäden', translations: { fr: 'Tickets de service et dommages', it: 'Ticket di servizio e danni', en: 'Service tickets & damage' }, slug: 'eigentuemer/tickets' },
						{ label: 'Verträge, Anlagen & Arbeiten', translations: { fr: 'Contrats, installations et travaux', it: 'Contratti, impianti e lavori', en: 'Contracts, installations & work' }, slug: 'eigentuemer/vertraege-anlagen' },
						{ label: 'Gemeinschafts-Forum', translations: { fr: 'Forum de la communauté', it: 'Forum della comunità', en: 'Community forum' }, slug: 'eigentuemer/forum' },
						{ label: 'Benachrichtigungseinstellungen', translations: { fr: 'Paramètres de notification', it: 'Impostazioni delle notifiche', en: 'Notification settings' }, slug: 'eigentuemer/benachrichtigungen' },
					],
				},
				{
					label: 'Handbuch für Verwaltungen', translations: { fr: 'Manuel pour les gérances', it: 'Manuale per le amministrazioni', en: 'Property manager manual' },
					items: [
						{ label: 'Übersicht & Rollenmodell', translations: { fr: 'Vue d’ensemble et rôles', it: 'Panoramica e ruoli', en: 'Overview & roles' }, slug: 'verwaltung/uebersicht' },
						{ label: 'Liegenschaften & Eigentümer', translations: { fr: 'Immeubles et propriétaires', it: 'Immobili e proprietari', en: 'Properties & owners' }, slug: 'verwaltung/liegenschaften-eigentuemer' },
						{ label: 'Überbauungen & Arbeitsräume', translations: { fr: 'Lotissements et espaces de travail', it: 'Complessi e aree di lavoro', en: 'Developments & workspaces' }, slug: 'verwaltung/ueberbauungen' },
						{ label: 'Versammlung vorbereiten', translations: { fr: 'Préparer l’assemblée', it: 'Preparare l’assemblea', en: 'Preparing a meeting' }, slug: 'verwaltung/versammlung-erstellen' },
						{ label: 'Live-Versammlungssteuerung', translations: { fr: 'Conduite de l’assemblée en direct', it: 'Conduzione dell’assemblea dal vivo', en: 'Running the live meeting' }, slug: 'verwaltung/versammlungssteuerung' },
						{ label: 'Check-in & Anwesenheit', translations: { fr: 'Check-in et présence', it: 'Check-in e presenze', en: 'Check-in & attendance' }, slug: 'verwaltung/checkin-praesenz' },
						{ label: 'Quorum & Beschlussfähigkeit', translations: { fr: 'Quorum', it: 'Quorum e validità', en: 'Quorum' }, slug: 'verwaltung/quorum' },
						{ label: 'Protokollführung & KI', translations: { fr: 'Procès-verbal et IA', it: 'Verbale e IA', en: 'Minutes & AI' }, slug: 'verwaltung/protokoll' },
						{ label: 'Dokumente & Vorlagen', translations: { fr: 'Documents et modèles', it: 'Documenti e modelli', en: 'Documents & templates' }, slug: 'verwaltung/dokumente-vorlagen' },
						{ label: 'Mitteilungen verfassen', translations: { fr: 'Rédiger des communications', it: 'Redigere comunicazioni', en: 'Writing messages' }, slug: 'verwaltung/mitteilungen' },
						{ label: 'Tickets & Pendenzen', translations: { fr: 'Tickets et tâches', it: 'Ticket e pendenze', en: 'Tickets & tasks' }, slug: 'verwaltung/tickets-pendenzen' },
						{ label: 'Forum-Moderation', translations: { fr: 'Modération du forum', it: 'Moderazione del forum', en: 'Forum moderation' }, slug: 'verwaltung/forum-moderation' },
						{ label: 'Verträge pflegen', translations: { fr: 'Gérer les contrats', it: 'Gestire i contratti', en: 'Managing contracts' }, slug: 'verwaltung/vertraege' },
						{ label: 'Technik & Unterhalt', translations: { fr: 'Technique et entretien', it: 'Tecnica e manutenzione', en: 'Facilities & maintenance' }, slug: 'verwaltung/technische-bewirtschaftung' },
						{ label: 'Administration & Team', translations: { fr: 'Administration et équipe', it: 'Amministrazione e team', en: 'Administration & team' }, slug: 'verwaltung/administration' },
						{ label: 'Finanzmodul einrichten', translations: { fr: 'Configurer le module financier', it: 'Configurare il modulo finanze', en: 'Setting up finance' }, slug: 'verwaltung/finanzen' },
						{ label: 'Finanzen im Geschäftsjahr', translations: { fr: 'Finances au cours de l’exercice', it: 'Finanze nell’esercizio', en: 'Finance through the year' }, slug: 'verwaltung/finanzen-jahreslauf' },
						{ label: 'Schnittstellen (API & Webhooks)', translations: { fr: 'Interfaces (API et webhooks)', it: 'Interfacce (API e webhook)', en: 'Interfaces (API & webhooks)' }, slug: 'verwaltung/schnittstellen' },
						{ label: 'Abacus-Anbindung (Pilot)', translations: { fr: 'Connexion Abacus (pilote)', it: 'Collegamento Abacus (pilota)', en: 'Abacus connection (pilot)' }, slug: 'verwaltung/abacus' },
						{ label: 'Abacus Schritt für Schritt', translations: { fr: 'Abacus pas à pas', it: 'Abacus passo dopo passo', en: 'Abacus step by step' }, slug: 'verwaltung/abacus-anleitung' },
						{ label: 'Abacus-Konzept & Datenhoheit', translations: { fr: 'Concept Abacus et souveraineté des données', it: 'Concetto Abacus e sovranità dei dati', en: 'Abacus concept & data ownership' }, slug: 'verwaltung/abacus-konzept' },
					],
				},
			],
		}),
		astroD2({
			experimental: {
				useD2js: true,
			},
		}),
	],
});
