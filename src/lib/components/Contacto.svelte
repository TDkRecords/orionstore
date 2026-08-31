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
			{ threshold: 0.2 },
		);
		observer.observe(sectionEl);
		return () => observer.disconnect();
	});
</script>

<section id="contacto" class="relative py-24 sm:py-32" bind:this={sectionEl}>
	<!-- Background -->
	<div class="pointer-events-none absolute inset-0">
		<div
			class="absolute bottom-0 left-1/2 h-100 w-200 -translate-x-1/2 rounded-full bg-orion-600/5 blur-[150px]"
		></div>
	</div>

	<div class="relative z-10 mx-auto max-w-4xl px-6">
		<!-- Header -->
		<div
			class="mb-16 text-center {visible
				? 'animate-slide-up'
				: 'opacity-0'}"
		>
			<span
				class="mb-4 inline-block text-xs font-semibold tracking-[0.25em] text-orion-400 uppercase"
				>Contacto</span
			>
			<h2
				class="font-display mb-4 text-4xl font-bold text-white sm:text-5xl"
			>
				{contactoSeccion.titulo}
			</h2>
			<p class="mx-auto max-w-xl text-base text-gray-400">
				{contactoSeccion.subtitulo}
			</p>
		</div>

		<!-- Contact Cards -->
		<div class="grid gap-6 sm:grid-cols-2">
			<!-- WhatsApp -->
			<a
				href={getWhatsappLink()}
				target="_blank"
				rel="noopener noreferrer"
				class="glass gradient-border group flex flex-col items-center gap-5 rounded-3xl p-10 text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-orion {visible
					? 'animate-scale-in'
					: 'opacity-0'}"
				style="animation-delay: 0.1s;"
			>
				<div
					class="flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-green-500/20 to-green-700/10 transition-all duration-300 group-hover:scale-110 group-hover:from-green-500/30"
				>
					<i class="{contacto.whatsapp.icono} text-4xl text-green-400"
					></i>
				</div>
				<div>
					<h3 class="mb-2 text-xl font-bold text-white">WhatsApp</h3>
					<p class="mb-3 text-sm text-gray-400">
						Escríbenos directamente
					</p>
					<span
						class="inline-block rounded-full bg-green-500/10 px-4 py-1.5 text-sm font-semibold text-green-400"
					>
						{contacto.whatsapp.display}
					</span>
				</div>
				<span
					class="mt-auto inline-flex items-center gap-2 text-sm font-medium text-green-400 opacity-0 transition-all duration-300 group-hover:opacity-100"
				>
					Abrir Chat <i class="fa-solid fa-arrow-right text-xs"></i>
				</span>
			</a>

			<!-- Instagram -->
			<a
				href={contacto.instagram.link}
				target="_blank"
				rel="noopener noreferrer"
				class="glass gradient-border group flex flex-col items-center gap-5 rounded-3xl p-10 text-center transition-all duration-500 hover:-translate-y-2 hover:shadow-orion {visible
					? 'animate-scale-in'
					: 'opacity-0'}"
				style="animation-delay: 0.2s;"
			>
				<div
					class="flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-pink-500/20 to-purple-700/10 transition-all duration-300 group-hover:scale-110 group-hover:from-pink-500/30"
				>
					<i class="{contacto.instagram.icono} text-4xl text-pink-400"
					></i>
				</div>
				<div>
					<h3 class="mb-2 text-xl font-bold text-white">Instagram</h3>
					<p class="mb-3 text-sm text-gray-400">
						Síguenos para novedades
					</p>
					<span
						class="inline-block rounded-full bg-pink-500/10 px-4 py-1.5 text-sm font-semibold text-pink-400"
					>
						{contacto.instagram.usuario}
					</span>
				</div>
				<span
					class="mt-auto inline-flex items-center gap-2 text-sm font-medium text-pink-400 opacity-0 transition-all duration-300 group-hover:opacity-100"
				>
					Ver Perfil <i class="fa-solid fa-arrow-right text-xs"></i>
				</span>
			</a>
		</div>
	</div>
</section>
