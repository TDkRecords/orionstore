<script>
	import { hero } from "$lib/data/textos.js";
	import { getWhatsappLink } from "$lib/data/contacto.js";
</script>

<section
	id="inicio"
	class="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
>
	<!-- Background Effects -->
	<div class="pointer-events-none absolute inset-0">
		<!-- Gradient Orbs -->
		<div
			class="absolute -top-40 -left-40 h-125 w-125 animate-float rounded-full bg-orion-500/10 blur-[120px]"
		></div>
		<div
			class="absolute -right-40 -bottom-40 h-150 w-150 rounded-full bg-orion-700/8 blur-[150px]"
			style="animation: float 8s ease-in-out infinite 2s;"
		></div>
		<div
			class="absolute top-1/2 left-1/2 h-75 w-75 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orion-400/5 blur-[100px]"
			style="animation: float 10s ease-in-out infinite 4s;"
		></div>

		<!-- Orbiting particles -->
		<div
			class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
		>
			<div
				class="h-2 w-2 rounded-full bg-orion-400/40"
				style="animation: orbit 12s linear infinite;"
			></div>
		</div>
		<div
			class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
		>
			<div
				class="h-1.5 w-1.5 rounded-full bg-orion-300/30"
				style="animation: orbit 18s linear infinite reverse;"
			></div>
		</div>
		<div
			class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
		>
			<div
				class="h-1 w-1 rounded-full bg-orion-500/50"
				style="animation: orbit 8s linear infinite 3s;"
			></div>
		</div>

		<!-- Grid pattern -->
		<div
			class="absolute inset-0 opacity-[0.03]"
			style="background-image: radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px); background-size: 60px 60px;"
		></div>
	</div>

	<!-- Content -->
	<div class="relative z-10 mx-auto max-w-4xl text-center">
		<!-- Title -->
		<h1
			class="font-display text-shadow-glow mb-6 text-6xl leading-tight font-extrabold tracking-tight text-white sm:text-7xl lg:text-8xl animate-slide-up"
		>
			{hero.titulo}
			<span class="gradient-text">{hero.subtitulo}</span>
		</h1>

		<!-- Lema -->
		<p
			class="mb-4 text-xl font-medium text-orion-300 sm:text-2xl animate-slide-up"
			style="animation-delay: 0.15s;"
		>
			{hero.lema}
		</p>

		<!-- Description -->
		<p
			class="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-gray-400 sm:text-lg animate-slide-up"
			style="animation-delay: 0.3s;"
		>
			{hero.descripcion}
		</p>

		<!-- CTAs -->
		<div
			class="flex flex-col items-center justify-center gap-4 sm:flex-row animate-slide-up"
			style="animation-delay: 0.45s;"
		>
			<a
				href={getWhatsappLink()}
				target="_blank"
				rel="noopener noreferrer"
				class="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-linear-to-r from-orion-500 to-orion-400 px-8 py-4 text-base font-bold text-white shadow-lg shadow-orion-500/25 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-orion-500/40"
			>
				<span
					class="absolute inset-0 bg-linear-to-r from-orion-400 to-orion-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
				></span>
				<i class="fa-brands fa-whatsapp relative z-10 text-xl"></i>
				<span class="relative z-10">{hero.cta}</span>
			</a>

			<a
				href="#productos"
				class="glass gradient-border group inline-flex items-center gap-3 rounded-full px-8 py-4 text-base font-semibold text-gray-300 transition-all duration-300 hover:text-white"
			>
				<span>Ver Productos</span>
				<i
					class="fa-solid fa-arrow-down text-sm transition-transform duration-300 group-hover:translate-y-1"
				></i>
			</a>
		</div>
	</div>

	<!-- Scroll indicator -->
	<div
		class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in"
		style="animation-delay: 1s;"
	>
		<div class="flex flex-col items-center gap-2 text-gray-500">
			<span class="text-[10px] font-medium tracking-[0.2em] uppercase"
				>Scroll</span
			>
			<div
				class="h-10 w-px bg-linear-to-b from-gray-500 to-transparent"
			></div>
		</div>
	</div>
</section>
