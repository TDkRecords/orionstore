<script>
	import { footer } from "$lib/data/textos.js";
	import { contacto, getWhatsappLink } from "$lib/data/contacto.js";
</script>

<footer class="relative border-t border-white/5 py-10 sm:py-14">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div
			class="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left"
		>
			<!-- Logo & Lema -->
			<div class="flex flex-col items-center gap-2 sm:items-start">
				<a href="#inicio" class="group flex items-center gap-2">
					<div
						class="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-orion-400 to-orion-600 transition-transform duration-300 group-hover:scale-105"
					>
						<i class="fa-solid fa-star text-white text-xs"></i>
					</div>
					<span
						class="font-display text-lg font-bold tracking-wider text-white"
					>
						ORION<span class="gradient-text ml-1 font-light">STORE</span>
					</span>
				</a>
				<p class="text-xs text-gray-400">{footer.lema}</p>
			</div>

			<!-- Quick Nav Links on Footer (Mobile friendly) -->
			<div class="flex flex-wrap items-center justify-center gap-5 text-xs text-gray-400">
				<a href="#inicio" class="transition-colors hover:text-white">Inicio</a>
				<a href="#beneficios" class="transition-colors hover:text-white">Beneficios</a>
				<a href="#productos" class="transition-colors hover:text-white">Productos</a>
				<a href="#contacto" class="transition-colors hover:text-white">Contacto</a>
			</div>

			<!-- Social Links -->
			<div class="flex items-center gap-3">
				<a
					href={getWhatsappLink()}
					target="_blank"
					rel="noopener noreferrer"
					class="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-gray-400 transition-all duration-300 hover:bg-green-500/15 hover:text-green-400 hover:scale-105 active:scale-95"
					aria-label="WhatsApp de Orion Store"
				>
					<i class="{contacto.whatsapp.icono} text-xl"></i>
				</a>
				<a
					href={contacto.instagram.link}
					target="_blank"
					rel="noopener noreferrer"
					class="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-gray-400 transition-all duration-300 hover:bg-pink-500/15 hover:text-pink-400 hover:scale-105 active:scale-95"
					aria-label="Instagram de Orion Store"
				>
					<i class="{contacto.instagram.icono} text-xl"></i>
				</a>
			</div>
		</div>

		<!-- Divider -->
		<div
			class="my-6 h-px bg-linear-to-r from-transparent via-white/10 to-transparent sm:my-8"
		></div>

		<!-- Copyright -->
		<p class="text-center text-xs text-gray-400">
			{footer.copyright}
		</p>
	</div>
</footer>
