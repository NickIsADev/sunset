const HEART_COUNT = 28;
const HEART_COLORS = ["text-yellow", "text-pond"];

function randomBetween(min, max) {
	return Math.random() * (max - min) + min;
}

function buildHeart(template, index) {
	const svg = template.cloneNode(true);
	const size = randomBetween(32, 78);
	const duration = randomBetween(14, 24);
	const delay = -randomBetween(0, duration);
	const left = randomBetween(2, 96);
	const rotate = randomBetween(-12, 12);
	const color = HEART_COLORS[index % HEART_COLORS.length];
	svg.classList.add("heart-particle", color);
	svg.style.setProperty("--left", left + "%");
	svg.style.setProperty("--size", size + "px");
	svg.style.setProperty("--duration", duration + "s");
	svg.style.setProperty("--delay", delay + "s");
	svg.style.setProperty("--rotate", rotate + "deg");
	return svg;
}

async function mountHearts() {
	const container = document.getElementById("hearts");
	if (!container) return;
	const response = await fetch("heart.svg");
	const markup = await response.text();
	const parsed = new DOMParser().parseFromString(markup, "image/svg+xml");
	const template = parsed.querySelector("svg");
	const fragment = document.createDocumentFragment();
	for (let i = 0; i < HEART_COUNT; i++) {
		fragment.appendChild(buildHeart(template, i));
	}
	container.appendChild(fragment);
}

mountHearts();
