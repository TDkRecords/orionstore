<script>
	import { contacto, getWhatsappLink } from "$lib/data/contacto.js";
	let isHovered = $state(false);
</script>

<div
	class="fixed bottom-5 right-5 z-40 flex items-center gap-3 sm:bottom-8 sm:right-8"
>
	<!-- Tooltip on desktop -->
	<div
		class="glass-strong pointer-events-none hidden items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-xl transition-all duration-300 sm:flex {isHovered
			? 'translate-x-0 opacity-100'
			: 'translate-x-4 opacity-0'}"
	>
		<span class="relative flex h-2 w-2">
			<span
				class="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"
			></span>
			<span
				class="relative inline-flex h-2 w-2 rounded-full bg-green-500"
			></span>
		</span>
		<span>¿Necesitas ayuda? ¡Escríbenos!</span>
	</div>

	<!-- Floating Button -->
	<a
		href={getWhatsappLink()}
		target="_blank"
		rel="noopener noreferrer"
		class="group relative flex h-14 w-14 items-center justify-center rounded-full bg-linear-to-tr from-green-600 via-green-500 to-emerald-400 text-white shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 animate-pulse-glow"
		aria-label="Contactar por WhatsApp"
		onmouseenter={() => (isHovered = true)}
		onmouseleave={() => (isHovered = false)}
	>
		<i
			class="fa-brands fa-whatsapp text-3xl transition-transform duration-300 group-hover:rotate-12"
		></i>

		<!-- Online notification dot on mobile -->
		<span
			class="absolute top-1 right-1 flex h-3.5 w-3.5 items-center justify-center"
		>
			<span
				class="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60"
			></span>
			<span
				class="relative inline-flex h-2.5 w-2.5 rounded-full border border-green-600 bg-white"
			></span>
		</span>
	</a>
</div>
