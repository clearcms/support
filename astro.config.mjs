// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.clearcms.app',
	output: 'static',
	adapter: vercel(),
	vite: {
		plugins: [tailwindcss()],
	},
	integrations: [
		starlight({
			title: 'ClearCMS',
			logo: {
				src: './src/assets/clearcms-logo.svg',
				replacesTitle: true,
			},
			customCss: ['./src/styles/custom.css'],
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/clearcms',
				},
			],
			sidebar: [
				{
					label: 'Docs',
					items: [
						{ label: 'Getting Started', slug: 'docs/getting-started' },
						{ label: 'Installation', slug: 'docs/installation' },
						{ label: 'Configuration', slug: 'docs/configuration' },
					],
				},
				{
					label: 'Changelog',
					items: [
						{ label: 'Latest Changes', slug: 'changelog/latest' },
					],
				},
				{
					label: 'Support',
					items: [
						{ label: 'FAQ', slug: 'support/faq' },
						{ label: 'Contact', slug: 'support/contact' },
					],
				},
			],
			head: [
				{
					tag: 'meta',
					attrs: {
						name: 'theme-color',
						content: '#6366f1',
					},
				},
			],
		}),
	],
});
