import { useCallback, useEffect, useRef, useState } from 'react';
import type { RepositoryItem } from '../data/portfolio';

interface Props {
	repositories: RepositoryItem[];
	totalCount: number;
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export default function RepositoryRail({ repositories, totalCount }: Props) {
	const railRef = useRef<HTMLDivElement>(null);
	const dragState = useRef({ active: false, dragged: false, startX: 0, startScrollLeft: 0 });

	const total = repositories.length;
	const minScale = total > 0 ? Math.min(1, 2 / total) : 0.15;

	const [isDragging, setIsDragging] = useState(false);
	const [canPrev, setCanPrev] = useState(false);
	const [canNext, setCanNext] = useState(total > 1);
	const [currentIndex, setCurrentIndex] = useState(1);
	const [progress, setProgress] = useState(minScale);

	const getStep = useCallback(() => {
		const rail = railRef.current;
		const firstCard = rail?.querySelector<HTMLElement>('.repo-card');
		if (!rail || !firstCard) return 320;
		const styles = getComputedStyle(rail);
		const gap = parseFloat(styles.columnGap || styles.gap) || 16;
		return firstCard.offsetWidth + gap;
	}, []);

	const syncState = useCallback(() => {
		const rail = railRef.current;
		if (!rail) return;

		const maxScrollLeft = Math.max(0, rail.scrollWidth - rail.clientWidth);
		const scrollLeft = rail.scrollLeft;

		setCanPrev(scrollLeft > 4);
		setCanNext(scrollLeft < maxScrollLeft - 4);

		const ratio = maxScrollLeft > 0 ? clamp(scrollLeft / maxScrollLeft, 0, 1) : 1;
		setProgress(minScale + (1 - minScale) * ratio);

		const step = Math.max(1, getStep());
		const nextIndex =
			maxScrollLeft > 0 && scrollLeft >= maxScrollLeft - 4
				? total
				: clamp(Math.round(scrollLeft / step) + 1, 1, total);
		setCurrentIndex(nextIndex);
	}, [getStep, minScale, total]);

	const scrollByDirection = useCallback(
		(direction: -1 | 1) => {
			const rail = railRef.current;
			if (!rail) return;
			const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
			rail.scrollBy({
				left: direction * getStep(),
				behavior: reduced ? 'auto' : 'smooth',
			});
		},
		[getStep],
	);

	useEffect(() => {
		syncState();
		window.addEventListener('resize', syncState);
		return () => window.removeEventListener('resize', syncState);
	}, [syncState]);

	useEffect(() => {
		const handlePointerMove = (event: PointerEvent) => {
			const state = dragState.current;
			const rail = railRef.current;
			if (!state.active || !rail) return;

			const dx = event.clientX - state.startX;
			if (!state.dragged && Math.abs(dx) > 6) {
				state.dragged = true;
				setIsDragging(true);
			}
			if (state.dragged) {
				rail.scrollLeft = state.startScrollLeft - dx;
			}
		};

		const handlePointerUp = () => {
			const state = dragState.current;
			if (!state.active) return;
			state.active = false;
			if (state.dragged) {
				setIsDragging(false);
				window.setTimeout(() => {
					state.dragged = false;
				}, 0);
			}
		};

		window.addEventListener('pointermove', handlePointerMove);
		window.addEventListener('pointerup', handlePointerUp);
		window.addEventListener('pointercancel', handlePointerUp);
		return () => {
			window.removeEventListener('pointermove', handlePointerMove);
			window.removeEventListener('pointerup', handlePointerUp);
			window.removeEventListener('pointercancel', handlePointerUp);
		};
	}, []);

	return (
		<>
			<div className="flex items-end justify-between gap-6 max-[46rem]:flex-col max-[46rem]:items-start max-[46rem]:gap-4" data-reveal style={{ ['--reveal-delay' as string]: '0ms' }}>
				<div>
					<p className="mb-3.5 text-pine text-[0.78rem] font-semibold tracking-[0.025em]">
						GitHub / Public work
					</p>
					<h1 className="text-[clamp(2rem,4vw,2.7rem)] font-[620] tracking-[-0.05em] leading-[1.12]">
						Repositories
					</h1>
					<p className="mt-3 max-w-[68ch] text-subtle text-[0.98rem] leading-[1.7]">
						{total} public repositories alongside Bookshelf-API and Stocko-Supply in Projects.
					</p>
				</div>

				<div className="flex shrink-0 items-center gap-2" aria-label="Repository carousel controls">
					<span
						className="mr-1.5 whitespace-nowrap text-[0.8rem] text-subtle tabular-nums"
						data-repo-counter
						aria-live="polite"
					>
						{String(currentIndex).padStart(2, '0')} / {String(total).padStart(2, '0')}
					</span>
					<button
						className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-line bg-card text-ink transition hover:border-pine hover:text-pine active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 max-[46rem]:h-11 max-[46rem]:w-11"
						type="button"
						data-repo-prev
						aria-label="Previous repositories"
						disabled={!canPrev}
						onClick={() => scrollByDirection(-1)}
					>
						<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
							<path
								d="M10 3.5 5.5 8 10 12.5"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					</button>
					<button
						className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-line bg-card text-ink transition hover:border-pine hover:text-pine active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 max-[46rem]:h-11 max-[46rem]:w-11"
						type="button"
						data-repo-next
						aria-label="Next repositories"
						disabled={!canNext}
						onClick={() => scrollByDirection(1)}
					>
						<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
							<path
								d="M6 3.5 10.5 8 6 12.5"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					</button>
				</div>
			</div>

			<div className="mt-7 min-w-0" data-reveal style={{ ['--reveal-delay' as string]: '90ms' }}>
				<div
					ref={railRef}
					className="repo-rail flex items-stretch gap-4 overflow-x-auto pb-1.5 rounded-md focus-visible:outline-2 focus-visible:outline-pine focus-visible:outline-offset-4"
					data-repo-rail
					data-dragging={isDragging ? 'true' : undefined}
					tabIndex={0}
					role="region"
					aria-label="Public repositories list"
					onScroll={syncState}
					onKeyDown={(event) => {
						if (event.key === 'ArrowRight') {
							event.preventDefault();
							scrollByDirection(1);
						} else if (event.key === 'ArrowLeft') {
							event.preventDefault();
							scrollByDirection(-1);
						}
					}}
					onPointerDown={(event) => {
						if (event.button !== 0 || event.pointerType === 'touch') return;
						if (event.target instanceof Element && event.target.closest('a, button')) return;
						dragState.current = {
							active: true,
							dragged: false,
							startX: event.clientX,
							startScrollLeft: railRef.current?.scrollLeft ?? 0,
						};
					}}
					onClickCapture={(event) => {
						if (dragState.current.dragged) event.preventDefault();
					}}
				>
					{repositories.map((repository) => (
						<article
							key={repository.name}
							className="repo-card portfolio-card flex min-w-0 flex-[0_0_clamp(265px,44%,332px)] snap-start flex-col rounded-md border border-line bg-card p-[1.35rem] max-[46rem]:flex-[0_0_84%]"
						>
							<p className="text-[0.76rem] font-semibold text-pine">{repository.type}</p>
							<h2 className="mt-2.5 text-[1.04rem] font-[630] tracking-[-0.025em] leading-[1.35]">
								{repository.name}
							</h2>
							<p className="mt-2.5 text-[0.87rem] leading-[1.65] text-ink">
								{repository.description}
							</p>
							<div className="mt-auto pt-3.5">
								<p className="text-[0.77rem] leading-[1.6] text-subtle">
									{repository.languages.length > 0
										? repository.languages.join(' · ')
										: 'No language detected'}
								</p>
								<a
									className="mt-3 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-pine underline-offset-[0.2em] hover:decoration-2"
									href={repository.url}
									target="_blank"
									rel="noreferrer"
								>
									View repository <span aria-hidden="true">↗</span>
								</a>
							</div>
						</article>
					))}
				</div>

				<div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-line" aria-hidden="true">
					<div
						className="repo-rail__progress-bar h-full w-full bg-pine"
						data-repo-progress
						style={{ ['--rail-progress' as string]: progress.toFixed(4) }}
					/>
				</div>
			</div>
		</>
	);
}
