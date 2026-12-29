<script lang="ts">
	import { onMount } from 'svelte';

	let { seed = 4821 }: { seed: number } = $props();
	let canvasEl: HTMLCanvasElement | undefined;

	function mulberry32(a: number) {
		return () => {
			a |= 0;
			a = (a + 0x6d2b79f5) | 0;
			let t = Math.imul(a ^ (a >>> 15), 1 | a);
			t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
			return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
		};
	}

	function drawOnce(currentSeed: number) {
		if (!canvasEl) return;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const w = window.innerWidth;
		const h = window.innerHeight;
		canvasEl.width = Math.floor(w * dpr);
		canvasEl.height = Math.floor(h * dpr);
		canvasEl.style.width = `${w}px`;
		canvasEl.style.height = `${h}px`;

		const ctx = canvasEl.getContext('2d');
		if (!ctx) return;

		ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		ctx.clearRect(0, 0, w, h);

		const rand = mulberry32(currentSeed);
		const originX = w > 760 ? w * 0.78 : w * 0.85;
		const originY = h * 0.56;
		const baseLen = Math.max(46, Math.min(w, h) * 0.12);

		type Branch = { x: number; y: number; angle: number; len: number; depth: number };
		const queue: Branch[] = [];
		const roots = 5;
		for (let i = 0; i < roots; i++) {
			const angle = (Math.PI * 2 * i) / roots + (rand() - 0.5) * 0.55;
			queue.push({ x: originX, y: originY, angle, len: baseLen * (0.8 + rand() * 0.45), depth: 0 });
		}

		ctx.lineCap = 'round';
		let drawn = 0;
		const maxSegments = w > 760 ? 220 : 120;

		while (queue.length > 0 && drawn < maxSegments) {
			const b = queue.shift()!;
			const nx = b.x + Math.cos(b.angle) * b.len;
			const ny = b.y + Math.sin(b.angle) * b.len;

			const alpha = Math.max(0.035, 0.16 - b.depth * 0.024);
			ctx.strokeStyle =
				b.depth % 2 === 0
					? `rgba(224, 142, 85, ${alpha.toFixed(3)})`
					: `rgba(245, 242, 236, ${(alpha * 0.65).toFixed(3)})`;
			ctx.lineWidth = Math.max(0.7, 1.8 - b.depth * 0.25);

			ctx.beginPath();
			ctx.moveTo(b.x, b.y);
			ctx.lineTo(nx, ny);
			ctx.stroke();
			drawn++;

			if (b.depth < 5 && b.len > 14) {
				const children = rand() > 0.35 ? 2 : 3;
				for (let c = 0; c < children; c++) {
					const spread = (rand() - 0.5) * 0.95;
					queue.push({
						x: nx,
						y: ny,
						angle: b.angle + spread,
						len: b.len * (0.68 + rand() * 0.22),
						depth: b.depth + 1
					});
				}
			}
		}
	}

	$effect(() => {
		drawOnce(seed);
	});

	onMount(() => {
		let timer: ReturnType<typeof setTimeout> | undefined;
		const onResize = () => {
			clearTimeout(timer);
			timer = setTimeout(() => drawOnce(seed), 180);
		};
		window.addEventListener('resize', onResize, { passive: true });
		return () => {
			clearTimeout(timer);
			window.removeEventListener('resize', onResize);
		};
	});
</script>

<canvas bind:this={canvasEl} class="gen-bg" aria-hidden="true"></canvas>

<style lang="sass">
.gen-bg
    position: fixed
    inset: 0
    z-index: 0
    pointer-events: none
</style>
