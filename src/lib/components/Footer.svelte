<script>
	import { footer } from "$lib/data/textos.js";
	import { contacto, getWhatsappLink } from "$lib/data/contacto.js";
</script>

<footer class="relative border-t border-white/5 py-12">
	<div class="mx-auto max-w-7xl px-6">
		<div
			class="flex flex-col items-center gap-8 sm:flex-row sm:justify-between"
		>
			<!-- Logo & Lema -->
			<div class="flex flex-col items-center gap-2 sm:items-start">
				<a href="#inicio" class="group flex items-center gap-2">
					<div
						class="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-orion-400 to-orion-600 transition-transform duration-300 group-hover:scale-110"
					>
						<i class="fa-solid fa-star text-white text-xs"></i>
					</div>
					<span
						class="font-display text-lg font-bold tracking-wider text-white"
					>
						ORION<span class="gradient-text ml-1 font-light"
							>STORE</span
						>
					</span>
				</a>
				<p class="text-xs text-gray-500">{footer.lema}</p>
			</div>

			<!-- Social Links -->
			<div class="flex items-center gap-4">
				<a
					href={getWhatsappLink()}
					target="_blank"
					rel="noopener noreferrer"
					class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-gray-400 transition-all duration-300 hover:bg-green-500/10 hover:text-green-400 hover:scale-110"
					aria-label="WhatsApp"
				>
					<i class="{contacto.whatsapp.icono} text-lg"></i>
				</a>
				<a
					href={contacto.instagram.link}
					target="_blank"
					rel="noopener noreferrer"
					class="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-gray-400 transition-all duration-300 hover:bg-pink-500/10 hover:text-pink-400 hover:scale-110"
					aria-label="Instagram"
				>
					<i class="{contacto.instagram.icono} text-lg"></i>
				</a>
			</div>
		</div>

		<!-- Divider -->
		<div
			class="my-8 h-px bg-linear-to-r from-transparent via-white/5 to-transparent"
		></div>

		<!-- Copyright -->
		<p class="text-center text-xs text-gray-600">{footer.copyright}</p>
	</div>
</footer>
