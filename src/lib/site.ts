export const SITE = {
	url: 'https://www.foukalma.cz',
	name: 'foukalma.',
	author: 'Matěj Foukal',
	description:
		'Matěj Foukal, data engineer and project manager. A blog about data systems, AI, open data, leading teams, and career choices.',
	image: '/me.jpg',
	sameAs: ['https://github.com/MiraZzle', 'https://www.linkedin.com/in/matej-foukal/']
};

export function absoluteUrl(path: string): string {
	return new URL(path, SITE.url).href;
}
