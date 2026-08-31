<script>
	import { contacto, getWhatsappLink } from "$lib/data/contacto.js";
	import { contactoSeccion } from "$lib/data/textos.js";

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

<section
	id="contacto"
	class="relative overflow-hidden py-16 sm:py-28"
	bind:this={sectionEl}
>
	<!-- Ambient glow -->
	<div class="pointer-events-none absolute inset-0">
		<div
			class="absolute bottom-0 left-1/2 h-80 w-150 -translate-x-1/2 rounded-full bg-orion-600/8 blur-[140px] sm:h-100 sm:w-200"
		></div>
	</div>

	<div class="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
		<!-- Header -->
		<div
			class="mb-12 text-center sm:mb-16 {visible
				? 'animate-slide-up'
				: 'opacity-0'}"
		>
			<span
				class="mb-3 inline-block rounded-full bg-orion-500/10 px-3.5 py-1 text-xs font-semibold tracking-[0.2em] text-orion-400 uppercase sm:mb-4"
			>
				Atención Inmediata
			</span>
			<h2
				class="font-display text-shadow-glow mb-3 text-3xl font-extrabold text-white sm:text-5xl"
			>
				{contactoSeccion.titulo}
			</h2>
			<p class="mx-auto max-w-xl px-2 text-sm text-gray-400 sm:text-base">
				{contactoSeccion.subtitulo}
			</p>
		</div>

		<!-- Contact Cards -->
		<div class="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
			<!-- WhatsApp Card -->
			<a
				href={getWhatsappLink()}
				target="_blank"
				rel="noopener noreferrer"
				class="glass gradient-border group flex flex-col items-center justify-between gap-5 rounded-3xl p-6 text-center transition-all duration-500 hover:-translate-y-1.5 hover:shadow-orion active:scale-98 sm:p-9 {visible
					? 'animate-scale-in'
					: 'opacity-0'}"
				style="animation-delay: 0.1s;"
			>
				<div
					class="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-green-500/20 to-green-700/10 shadow-lg shadow-green-500/10 transition-all duration-300 group-hover:scale-110 group-hover:from-green-500/30 sm:h-20 sm:w-20"
				>
					<i class="{contacto.whatsapp.icono} text-3xl text-green-400 sm:text-4xl"></i>
				</div>
				<div>
					<h3 class="mb-1.5 text-lg font-bold text-white sm:text-xl">WhatsApp</h3>
					<p class="mb-3 text-xs text-gray-400 sm:text-sm">
						Escríbenos directamente para asesoría y pedidos
					</p>
					<span
						class="inline-block rounded-full bg-green-500/15 px-4 py-1 text-xs font-bold text-green-300 sm:text-sm"
					>
						{contacto.whatsapp.display}
					</span>
				</div>
				<span
					class="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-green-400 transition-all duration-300 group-hover:translate-x-1 sm:text-sm"
				>
					<span>Abrir Chat en WhatsApp</span>
					<i class="fa-solid fa-arrow-right text-xs"></i>
				</span>
			</a>

			<!-- Instagram Card -->
			<a
				href={contacto.instagram.link}
				target="_blank"
				rel="noopener noreferrer"
				class="glass gradient-border group flex flex-col items-center justify-between gap-5 rounded-3xl p-6 text-center transition-all duration-500 hover:-translate-y-1.5 hover:shadow-orion active:scale-98 sm:p-9 {visible
					? 'animate-scale-in'
					: 'opacity-0'}"
				style="animation-delay: 0.2s;"
			>
				<div
					class="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-pink-500/20 to-purple-700/10 shadow-lg shadow-pink-500/10 transition-all duration-300 group-hover:scale-110 group-hover:from-pink-500/30 sm:h-20 sm:w-20"
				>
					<i class="{contacto.instagram.icono} text-3xl text-pink-400 sm:text-4xl"></i>
				</div>
				<div>
					<h3 class="mb-1.5 text-lg font-bold text-white sm:text-xl">Instagram</h3>
					<p class="mb-3 text-xs text-gray-400 sm:text-sm">
						Síguenos para sorteos, novedades y promociones
					</p>
					<span
						class="inline-block rounded-full bg-pink-500/15 px-4 py-1 text-xs font-bold text-pink-300 sm:text-sm"
					>
						{contacto.instagram.usuario}
					</span>
				</div>
				<span
					class="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-pink-400 transition-all duration-300 group-hover:translate-x-1 sm:text-sm"
				>
					<span>Ver Perfil Oficial</span>
					<i class="fa-solid fa-arrow-right text-xs"></i>
				</span>
			</a>
		</div>
	</div>
</section>
