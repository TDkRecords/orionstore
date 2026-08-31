<script>
	import { beneficios } from "$lib/data/textos.js";

	let visible = $state(false);
	let sectionEl;

	$effect(() => {
		if (!sectionEl) return;
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) visible = true;
			},
			{ threshold: 0.15 },
		);
		observer.observe(sectionEl);
		return () => observer.disconnect();
	});
</script>

<section id="beneficios" class="relative py-24 sm:py-32" bind:this={sectionEl}>
	<!-- Background accent -->
	<div class="pointer-events-none absolute inset-0">
		<div
			class="absolute top-0 left-1/2 h-100 w-150 -translate-x-1/2 rounded-full bg-orion-600/5 blur-[120px]"
		></div>
	</div>

	<div class="relative z-10 mx-auto max-w-7xl px-6">
		<!-- Header -->
		<div
			class="mb-16 text-center {visible
				? 'animate-slide-up'
				: 'opacity-0'}"
		>
			<span
				class="mb-4 inline-block text-xs font-semibold tracking-[0.25em] text-orion-400 uppercase"
				>Beneficios</span
			>
			<h2
				class="font-display mb-4 text-4xl font-bold text-white sm:text-5xl"
			>
				{beneficios.titulo}
			</h2>
			<p class="mx-auto max-w-xl text-base text-gray-400">
				{beneficios.subtitulo}
			</p>
		</div>

		<!-- Cards Grid -->
		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{#each beneficios.items as item, i}
				<div
					class="glass gradient-border group relative rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-orion {visible
						? 'animate-scale-in'
						: 'opacity-0'}"
					style="animation-delay: {0.1 + i * 0.12}s;"
				>
					<!-- Icon -->
					<div
						class="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-br from-orion-500/20 to-orion-700/10 transition-all duration-300 group-hover:from-orion-500/30 group-hover:to-orion-600/20 group-hover:scale-110"
					>
						<i
							class="{item.icono} text-2xl text-orion-400 transition-colors group-hover:text-orion-300"
						></i>
					</div>

					<!-- Text -->
					<h3 class="mb-3 text-lg font-bold text-white">
						{item.titulo}
					</h3>
					<p class="text-sm leading-relaxed text-gray-400">
						{item.descripcion}
					</p>

					<!-- Hover glow -->
					<div
						class="pointer-events-none absolute -bottom-1 left-1/2 h-20 w-3/4 -translate-x-1/2 rounded-full bg-orion-500/0 blur-2xl transition-all duration-500 group-hover:bg-orion-500/10"
					></div>
				</div>
			{/each}
		</div>
	</div>
</section>
