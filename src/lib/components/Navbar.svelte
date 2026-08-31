<script>
	import { hero } from "$lib/data/textos.js";
	import { getWhatsappLink } from "$lib/data/contacto.js";

	let scrolled = $state(false);
	let mobileOpen = $state(false);

	const navLinks = [
		{ label: "Inicio", href: "#inicio" },
		{ label: "Beneficios", href: "#beneficios" },
		{ label: "Productos", href: "#productos" },
		{ label: "Contacto", href: "#contacto" },
	];

	function handleScroll() {
		scrolled = window.scrollY > 30;
	}

	function closeMobile() {
		mobileOpen = false;
	}

	function toggleMobile() {
		mobileOpen = !mobileOpen;
	}
</script>

<svelte:window onscroll={handleScroll} />

<nav
	id="navbar"
	class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 {scrolled
		? 'glass-strong py-2.5 shadow-xl sm:py-3'
		: 'bg-transparent py-4 sm:py-5'}"
>
	<div
		class="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
	>
		<!-- Logo -->
		<a
			href="#inicio"
			onclick={closeMobile}
			class="group flex items-center gap-2.5 text-left"
		>
			<div
				class="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-orion-400 to-orion-600 shadow-md shadow-orion-500/25 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10"
			>
				<i class="fa-solid fa-star text-white text-base sm:text-lg"></i>
			</div>
			<span
				class="font-display text-xl font-extrabold tracking-wider text-white sm:text-2xl"
			>
				{hero.titulo}<span class="gradient-text ml-1 font-semibold"
					>{hero.subtitulo}</span
				>
			</span>
		</a>

		<!-- Desktop Nav -->
		<div class="hidden items-center gap-7 md:flex">
			{#each navLinks as link}
				<a
					href={link.href}
					class="relative text-sm font-medium tracking-wide text-gray-300 transition-colors duration-300 hover:text-white
						after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-linear-to-r after:from-orion-400 after:to-orion-500 after:transition-all after:duration-300
						hover:after:w-full"
				>
					{link.label}
				</a>
			{/each}
			<a
				href={getWhatsappLink()}
				target="_blank"
				rel="noopener noreferrer"
				class="flex items-center gap-2 rounded-full bg-linear-to-r from-orion-500 to-orion-400 px-5 py-2 text-sm font-semibold text-white shadow-md shadow-orion-500/20 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orion-500/35 active:scale-95"
			>
				<i class="fa-brands fa-whatsapp text-base text-green-300"></i>
				<span>Comprar</span>
			</a>
		</div>

		<!-- Mobile Menu Button -->
		<button
			class="flex h-10 w-10 items-center justify-center rounded-xl glass text-white transition-all hover:bg-white/10 active:scale-95 md:hidden"
			onclick={toggleMobile}
			aria-label="Abrir o cerrar menú"
			aria-expanded={mobileOpen}
		>
			<i
				class="fa-solid {mobileOpen
					? 'fa-xmark'
					: 'fa-bars'} text-lg transition-transform duration-300"
			></i>
		</button>
	</div>

	<!-- Mobile Dropdown Menu -->
	{#if mobileOpen}
		<!-- Backdrop for mobile closing -->
		<div
			class="fixed inset-0 top-15 z-40 bg-black/60 backdrop-blur-xs md:hidden"
			onclick={closeMobile}
			role="presentation"
		></div>

		<div
			class="glass-strong relative z-50 mx-4 mt-2 max-w-sm rounded-2xl border border-white/10 p-5 shadow-2xl animate-slide-down md:hidden"
		>
			<div class="flex flex-col gap-2">
				{#each navLinks as link}
					<a
						href={link.href}
						onclick={closeMobile}
						class="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-gray-200 transition-all hover:bg-white/10 hover:text-white active:scale-98"
					>
						<span>{link.label}</span>
						<i
							class="fa-solid fa-chevron-right text-xs text-gray-500"
						></i>
					</a>
				{/each}

				<a
					href={getWhatsappLink()}
					target="_blank"
					rel="noopener noreferrer"
					onclick={closeMobile}
					class="mt-3 flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-orion-500 to-orion-400 px-5 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-orion-500/25 active:scale-95"
				>
					<i class="fa-brands fa-whatsapp text-lg text-green-300"></i>
					<span>Comprar por WhatsApp</span>
				</a>
			</div>
		</div>
	{/if}
</nav>
