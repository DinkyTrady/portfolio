const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function initPortfolioScroll() {
	const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.tab-list .tab-button'));
	const sections = links
		.map((link) => document.getElementById(link.hash.slice(1)))
		.filter((el): el is HTMLElement => el instanceof HTMLElement);
	const anchors = sections
		.map((section) => document.querySelector<HTMLElement>(`[data-section-anchor="${section.id}"]`))
		.filter((el): el is HTMLElement => el instanceof HTMLElement);
	const progressEl = document.querySelector<HTMLElement>('[data-scroll-progress]');

	if (links.length === 0 || sections.length !== links.length || anchors.length !== sections.length) {
		return;
	}

	const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
	const stickyBreakpoint = window.matchMedia('(min-width: 46.0625rem)');

	let flowTops: number[] = [];

	const revealSection = (section: HTMLElement) => {
		section.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'));
	};

	const measureLayout = () => {
		const scrollY = window.scrollY;
		flowTops = anchors.map((anchor) => anchor.getBoundingClientRect().top + scrollY);

		const useSticky = stickyBreakpoint.matches;
		const availableHeight = window.innerHeight;

		sections.forEach((section) => {
			if (!useSticky) {
				section.style.removeProperty('--sticky-top');
				return;
			}
			const height = section.offsetHeight;
			const stickyTop = height <= availableHeight ? 0 : window.innerHeight - height;
			section.style.setProperty('--sticky-top', `${stickyTop}px`);
		});
	};

	const updateScrollDriven = () => {
		const scrollY = window.scrollY;
		const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

		if (progressEl) {
			progressEl.style.setProperty('--scroll-progress', clamp(scrollY / maxScroll, 0, 1).toFixed(4));
		}

		const useSticky = stickyBreakpoint.matches && !reducedMotionQuery.matches;

		sections.forEach((section, index) => {
			if (!useSticky || index === sections.length - 1) {
				section.style.setProperty('--cover', '0');
				return;
			}

			const nextTop = flowTops[index + 1];
			const startY = Math.max(0, nextTop - window.innerHeight);
			const endY = Math.max(startY + 1, nextTop);
			const cover = clamp((scrollY - startY) / (endY - startY), 0, 1);
			section.style.setProperty('--cover', cover.toFixed(4));
		});

		const atBottom = scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
		let activeIndex = 0;
		if (atBottom) {
			activeIndex = sections.length - 1;
		} else {
			const thresholdY = scrollY + window.innerHeight * 0.38;
			for (let i = 0; i < flowTops.length; i += 1) {
				if (flowTops[i] <= thresholdY) activeIndex = i;
			}
		}

		links.forEach((link, index) => {
			if (index === activeIndex) link.setAttribute('aria-current', 'location');
			else link.removeAttribute('aria-current');
		});

		sections.forEach((section, index) => {
			if (flowTops[index] <= scrollY + window.innerHeight * 0.92) {
				revealSection(section);
			}
		});
	};

	document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((anchorLink) => {
		anchorLink.addEventListener('click', (event) => {
			const hash = anchorLink.getAttribute('href');
			if (!hash || hash === '#') return;
			const targetIndex = sections.findIndex((s) => `#${s.id}` === hash);
			if (targetIndex === -1) return;
			event.preventDefault();
			window.scrollTo({
				top: Math.max(0, flowTops[targetIndex] ?? 0),
				behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
			});
			history.replaceState(null, '', hash);
		});
	});

	let rafPending = false;
	const scheduleScrollUpdate = () => {
		if (rafPending) return;
		rafPending = true;
		window.requestAnimationFrame(() => {
			rafPending = false;
			updateScrollDriven();
		});
	};

	if ('IntersectionObserver' in window && !reducedMotionQuery.matches) {
		document.documentElement.classList.add('reveal-ready');

		const sectionObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) return;
					revealSection(entry.target);
					sectionObserver.unobserve(entry.target);
				});
			},
			{ rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
		);

		window.requestAnimationFrame(() => revealSection(sections[0]));
		sections.slice(1).forEach((section) => sectionObserver.observe(section));
	}

	measureLayout();
	updateScrollDriven();

	window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
	window.addEventListener('resize', () => {
		measureLayout();
		scheduleScrollUpdate();
	});

	if ('ResizeObserver' in window) {
		const ro = new ResizeObserver(() => {
			measureLayout();
			scheduleScrollUpdate();
		});
		sections.forEach((section) => ro.observe(section));
	}

	if (window.location.hash) {
		const initialIndex = sections.findIndex((s) => `#${s.id}` === window.location.hash);
		if (initialIndex > 0) {
			window.scrollTo(0, Math.max(0, flowTops[initialIndex] ?? 0));
			updateScrollDriven();
		}
	}
}
