import defaultText from './default-text.json' with {type: 'json'};
const form = document.querySelector('form');
form.intro.value = defaultText.intro;
form.episode.value = defaultText.episode;
form.title.value = defaultText.title;
form.main.value = defaultText.main.join('\n\n');
form.addEventListener('submit', event => {
	event.preventDefault();
	const formData = Object.fromEntries(new FormData(event.target));
	const intro = document.createElement('div');
	const introScreenCard = document.createElement('div');
	const logo = document.createElement('img');
	const logoScreenCard = document.createElement('div');
	const textCrawlEpisode = document.createElement('div');
	const textCrawlTitle = document.createElement('div');
	const textCrawl = document.createElement('div');
	const textCrawlScreenCard = document.createElement('div');
	const viewbox = document.createElement('div');
	const audio = document.querySelector('audio');

	intro.id = 'intro';
	intro.append(textProcessor(formData.intro));
	introScreenCard.classList.add('screen-card');
	introScreenCard.append(intro);

	logo.id = 'logo';
	logo.src = 'star-wars-logo.svg';
	logoScreenCard.classList.add('screen-card');
	logoScreenCard.append(logo);

	textCrawlEpisode.id = 'episode';
	textCrawlEpisode.append(textProcessor(formData.episode));
	textCrawlTitle.id = 'title';
	textCrawlTitle.append(textProcessor(formData.title));
	textCrawl.id = 'text-crawl';
	textCrawl.append(
		textCrawlEpisode,
		textCrawlTitle,
		...formData.main.trim().split(/\n+/).map(pText => {
			const p = document.createElement('p');
			p.append(textProcessor(pText));
			return p;
		}),
	);
	textCrawlScreenCard.classList.add('screen-card');
	textCrawlScreenCard.append(textCrawl);

	viewbox.id = 'viewbox';
	viewbox.append(introScreenCard, logoScreenCard, textCrawlScreenCard);
	audio.before(viewbox);
	audio.play();
	document.body.classList.add('active');
	setTimeout(() => {
		location.reload();
	}, 95000);
});

function textProcessor(input) {
	return input.trim().replace(
		/(\S+?\s*\.\s*\.(?:\s*\.)+)/g, match => match.replace(/\s+/g, '\u202F')
	);
}
