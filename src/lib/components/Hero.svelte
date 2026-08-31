<script>
	import { hero } from "$lib/data/textos.js";
	import { getWhatsappLink } from "$lib/data/contacto.js";
</script>

<section
	id="inicio"
	class="relative flex min-h-[92vh] items-center justify-center overflow-hidden px-4 pt-20 pb-16 sm:px-6 sm:py-28 lg:min-h-screen"
>
	<!-- Background Ambient Effects -->
	<div class="pointer-events-none absolute inset-0 overflow-hidden">
		<!-- Gradient Orbs -->
		<div
			class="absolute -top-20 -left-20 h-72 w-72 animate-float rounded-full bg-orion-500/15 blur-[100px] sm:-top-40 sm:-left-40 sm:h-125 sm:w-125 sm:blur-[140px]"
		></div>
		<div
			class="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-orion-700/12 blur-[110px] sm:-right-40 sm:-bottom-40 sm:h-150 sm:w-150 sm:blur-[160px]"
			style="animation: float 8s ease-in-out infinite 2s;"
		></div>
		<div
			class="absolute top-1/2 left-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orion-400/8 blur-[90px] sm:h-96 sm:w-96 sm:blur-[120px]"
			style="animation: float 10s ease-in-out infinite 4s;"
		></div>

		<!-- Orbiting Particles -->
		<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden sm:block">
			<div
				class="h-2 w-2 rounded-full bg-orion-400/50"
				style="animation: orbit 12s linear infinite;"
			></div>
		</div>
		<div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden sm:block">
			<div
				class="h-1.5 w-1.5 rounded-full bg-orion-300/40"
				style="animation: orbit 18s linear infinite reverse;"
			></div>
		</div>

		<!-- Subtle Grid Pattern -->
		<div
			class="absolute inset-0 opacity-[0.03]"
			style="background-image: radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px); background-size: 40px 40px;"
		></div>
	</div>

	<!-- Content Container -->
	<div class="relative z-10 mx-auto max-w-4xl text-center">
		<!-- Store Badge -->
		<div
			class="mb-6 inline-flex items-center gap-2 rounded-full border border-orion-500/30 bg-orion-500/10 px-4 py-1.5 text-xs font-semibold text-orion-300 backdrop-blur-md animate-slide-up"
		>
			<span class="flex h-2 w-2 rounded-full bg-orion-400 animate-ping"></span>
			<span>Tecnología y Accesorios Premium</span>
		</div>

		<!-- Main Headline -->
		<h1
			class="font-display text-shadow-glow mb-4 text-4xl leading-tight font-black tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl animate-slide-up"
			style="animation-delay: 0.1s;"
		>
			{hero.titulo}
			<span class="gradient-text ml-1 sm:ml-2">{hero.subtitulo}</span>
		</h1>

		<!-- Slogan / Lema -->
		<p
			class="mb-4 text-lg font-semibold text-orion-200 sm:text-2xl animate-slide-up"
			style="animation-delay: 0.2s;"
		>
			{hero.lema}
		</p>

		<!-- Description -->
		<p
			class="mx-auto mb-8 max-w-2xl px-2 text-sm leading-relaxed text-gray-400 sm:mb-10 sm:text-lg animate-slide-up"
			style="animation-delay: 0.3s;"
		>
			{hero.descripcion}
		</p>

		<!-- Call to Action Buttons -->
		<div
			class="flex flex-col items-stretch justify-center gap-3.5 px-4 sm:flex-row sm:items-center sm:gap-4 sm:px-0 animate-slide-up"
			style="animation-delay: 0.4s;"
		>
			<a
				href={getWhatsappLink()}
				target="_blank"
				rel="noopener noreferrer"
				class="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-linear-to-r from-orion-500 via-orion-600 to-orion-500 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-orion-500/25 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orion-500/40 active:scale-98 sm:text-base"
			>
				<span
					class="absolute inset-0 bg-linear-to-r from-orion-400 to-orion-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
				></span>
				<i class="fa-brands fa-whatsapp relative z-10 text-xl text-green-300"></i>
				<span class="relative z-10">{hero.cta}</span>
			</a>

			<a
				href="#productos"
				class="glass gradient-border group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold text-gray-200 transition-all duration-300 hover:text-white hover:bg-white/10 active:scale-98 sm:text-base"
			>
				<span>Explorar Catálogo</span>
				<i
					class="fa-solid fa-arrow-down text-xs text-orion-400 transition-transform duration-300 group-hover:translate-y-1"
				></i>
			</a>
		</div>

		<!-- Quick Key Highlights Bar -->
		<div
			class="mt-12 grid grid-cols-2 gap-3 border-t border-white/5 pt-8 sm:grid-cols-4 sm:gap-4 sm:pt-10 animate-fade-in"
			style="animation-delay: 0.6s;"
		>
			<div class="flex items-center justify-center gap-2 text-gray-400">
				<i class="fa-solid fa-truck-fast text-xs text-orion-400 sm:text-sm"></i>
				<span class="text-xs font-medium text-gray-300">Envío Gratis</span>
			</div>
			<div class="flex items-center justify-center gap-2 text-gray-400">
				<i class="fa-solid fa-shield-halved text-xs text-orion-400 sm:text-sm"></i>
				<span class="text-xs font-medium text-gray-300">Garantía Real</span>
			</div>
			<div class="flex items-center justify-center gap-2 text-gray-400">
				<i class="fa-solid fa-star text-xs text-orion-400 sm:text-sm"></i>
				<span class="text-xs font-medium text-gray-300">Puntos & Sorteos</span>
			</div>
			<div class="flex items-center justify-center gap-2 text-gray-400">
				<i class="fa-solid fa-bolt text-xs text-orion-400 sm:text-sm"></i>
				<span class="text-xs font-medium text-gray-300">Entrega Rápida</span>
			</div>
		</div>
	</div>

	<!-- Scroll Down Indicator (Desktop) -->
	<div
		class="absolute bottom-4 left-1/2 hidden -translate-x-1/2 sm:block animate-fade-in"
		style="animation-delay: 1s;"
	>
		<a
			href="#beneficios"
			class="flex flex-col items-center gap-1.5 text-gray-500 transition-colors hover:text-orion-400"
			aria-label="Ir a beneficios"
		>
			<span class="text-[10px] font-semibold tracking-[0.2em] uppercase">Bajar</span>
			<i class="fa-solid fa-chevron-down text-xs animate-bounce"></i>
		</a>
	</div>
</section>
