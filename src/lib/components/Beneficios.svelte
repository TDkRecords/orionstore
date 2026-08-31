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
			{ threshold: 0.12 },
		);
		observer.observe(sectionEl);
		return () => observer.disconnect();
	});
</script>

<section
	id="beneficios"
	class="relative overflow-hidden py-16 sm:py-28"
	bind:this={sectionEl}
>
	<!-- Background accent -->
	<div class="pointer-events-none absolute inset-0">
		<div
			class="absolute top-0 left-1/2 h-80 w-125 -translate-x-1/2 rounded-full bg-orion-600/5 blur-[120px] sm:h-100 sm:w-150"
		></div>
	</div>

	<div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Header -->
		<div
			class="mb-12 text-center sm:mb-16 {visible
				? 'animate-slide-up'
				: 'opacity-0'}"
		>
			<span
				class="mb-3 inline-block rounded-full bg-orion-500/10 px-3.5 py-1 text-xs font-semibold tracking-[0.2em] text-orion-400 uppercase sm:mb-4"
			>
				Ventajas Exclusivas
			</span>
			<h2
				class="font-display text-shadow-glow mb-3 text-3xl font-extrabold text-white sm:text-5xl"
			>
				{beneficios.titulo}
			</h2>
			<p class="mx-auto max-w-xl px-2 text-sm text-gray-400 sm:text-base">
				{beneficios.subtitulo}
			</p>
		</div>

		<!-- Cards Grid -->
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
			{#each beneficios.items as item, i}
				<div
					class="glass gradient-border group relative flex flex-col items-start rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-orion sm:p-7 {visible
						? 'animate-scale-in'
						: 'opacity-0'}"
					style="animation-delay: {0.1 + i * 0.1}s;"
				>
					<!-- Icon -->
					<div
						class="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-linear-to-br from-orion-500/20 to-orion-700/10 shadow-md shadow-orion-500/10 transition-all duration-300 group-hover:from-orion-500/30 group-hover:to-orion-600/20 group-hover:scale-110"
					>
						<i
							class="{item.icono} text-xl text-orion-400 transition-colors group-hover:text-orion-300"
						></i>
					</div>

					<!-- Content -->
					<h3 class="mb-2 text-base font-bold text-white sm:text-lg">
						{item.titulo}
					</h3>
					<p class="text-xs leading-relaxed text-gray-400 sm:text-sm">
						{item.descripcion}
					</p>

					<!-- Subtle hover glow -->
					<div
						class="pointer-events-none absolute -bottom-1 left-1/2 h-16 w-3/4 -translate-x-1/2 rounded-full bg-orion-500/0 blur-2xl transition-all duration-500 group-hover:bg-orion-500/15"
					></div>
				</div>
			{/each}
		</div>
	</div>
</section>
