<script>
	import { categorias } from "$lib/data/productos.js";
	import { productosSeccion } from "$lib/data/textos.js";

	let activeCategory = $state(categorias[0].id);
	let visible = $state(false);
	let sectionEl;

	let activeCat = $derived(categorias.find((c) => c.id === activeCategory));

	$effect(() => {
		if (!sectionEl) return;
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) visible = true;
			},
			{ threshold: 0.1 },
		);
		observer.observe(sectionEl);
		return () => observer.disconnect();
	});
</script>

<section id="productos" class="relative py-24 sm:py-32" bind:this={sectionEl}>
	<!-- Background -->
	<div class="pointer-events-none absolute inset-0">
		<div
			class="absolute -right-40 top-1/2 h-125 w-125 -translate-y-1/2 rounded-full bg-orion-700/5 blur-[150px]"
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
				>Catálogo</span
			>
			<h2
				class="font-display mb-4 text-4xl font-bold text-white sm:text-5xl"
			>
				{productosSeccion.titulo}
			</h2>
			<p class="mx-auto max-w-xl text-base text-gray-400">
				{productosSeccion.subtitulo}
			</p>
		</div>

		<!-- Category Tabs -->
		<div
			class="mb-12 flex flex-wrap items-center justify-center gap-3 {visible
				? 'animate-fade-in'
				: 'opacity-0'}"
			style="animation-delay: 0.2s;"
		>
			{#each categorias as cat}
				<button
					onclick={() => (activeCategory = cat.id)}
					class="group flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300
						{activeCategory === cat.id
						? 'bg-linear-to-r from-orion-500 to-orion-400 text-white shadow-lg shadow-orion-500/25'
						: 'glass text-gray-400 hover:text-white hover:bg-white/5'}"
				>
					<i class="{cat.icono} text-base"></i>
					<span>{cat.nombre}</span>
				</button>
			{/each}
		</div>

		<!-- Category Description -->
		{#if activeCat}
			<div class="mb-10 text-center">
				<p class="text-base text-gray-400 italic">
					{activeCat.descripcion}
				</p>
			</div>
		{/if}

		<!-- Products Grid -->
		{#if activeCat}
			<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
				{#each activeCat.productos as producto, i (producto.nombre)}
					<div
						class="glass gradient-border group relative overflow-hidden rounded-2xl p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-orion animate-scale-in"
						style="animation-delay: {i * 0.08}s;"
					>
						<!-- Icon Circle -->
						<div
							class="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-orion-500/15 to-orion-700/8 transition-all duration-300 group-hover:from-orion-500/25 group-hover:to-orion-600/15 group-hover:scale-110"
						>
							<i
								class="{producto.icono} text-2xl text-orion-400 group-hover:text-orion-300 transition-colors"
							></i>
						</div>

						<!-- Info -->
						<h3 class="mb-2 text-lg font-bold text-white">
							{producto.nombre}
						</h3>
						<p class="mb-4 text-sm leading-relaxed text-gray-400">
							{producto.descripcion}
						</p>

						<!-- Tags -->
						<div class="flex flex-wrap gap-2">
							{#if producto.color}
								<span
									class="rounded-full bg-orion-500/10 px-3 py-1 text-[11px] font-medium tracking-wide text-orion-300"
								>
									{producto.color}
								</span>
							{/if}
							{#if producto.variantes}
								{#each producto.variantes as v}
									<span
										class="rounded-full bg-white/5 px-3 py-1 text-[11px] font-medium tracking-wide text-gray-400"
									>
										{v}
									</span>
								{/each}
							{/if}
						</div>

						<!-- Hover border glow -->
						<div
							class="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-1 ring-orion-500/20 transition-opacity duration-500 group-hover:opacity-100"
						></div>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</section>
