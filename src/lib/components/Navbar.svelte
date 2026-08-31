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
		scrolled = window.scrollY > 50;
	}

	function closeMobile() {
		mobileOpen = false;
	}
</script>

<svelte:window onscroll={handleScroll} />

<nav
	id="navbar"
	class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 {scrolled
		? 'glass-strong shadow-lg py-3'
		: 'py-5 bg-transparent'}"
>
	<div class="mx-auto flex max-w-7xl items-center justify-between px-6">
		<!-- Logo -->
		<a href="#inicio" class="group flex items-center gap-2">
			<div
				class="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-orion-400 to-orion-600 transition-transform duration-300 group-hover:scale-110"
			>
				<i class="fa-solid fa-star text-white text-lg"></i>
			</div>
			<span
				class="font-display text-2xl font-bold tracking-wider text-white"
			>
				{hero.titulo}<span class="gradient-text ml-1 font-light"
					>{hero.subtitulo}</span
				>
			</span>
		</a>

		<!-- Desktop Nav -->
		<div class="hidden items-center gap-8 md:flex">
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
				class="rounded-full bg-linear-to-r from-orion-500 to-orion-400 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orion-500/30"
			>
				<i class="fa-brands fa-whatsapp mr-2"></i>Comprar
			</a>
		</div>

		<!-- Mobile Toggle -->
		<button
			class="flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 md:hidden"
			onclick={() => (mobileOpen = !mobileOpen)}
			aria-label="Menú de navegación"
		>
			<i
				class="fa-solid {mobileOpen
					? 'fa-xmark'
					: 'fa-bars'} text-xl transition-transform duration-300"
			></i>
		</button>
	</div>

	<!-- Mobile Menu -->
	{#if mobileOpen}
		<div
			class="glass-strong mx-4 mt-3 animate-slide-down rounded-2xl p-6 md:hidden"
		>
			<div class="flex flex-col gap-4">
				{#each navLinks as link}
					<a
						href={link.href}
						onclick={closeMobile}
						class="rounded-xl px-4 py-3 text-sm font-medium text-gray-300 transition-all hover:bg-white/5 hover:text-white"
					>
						{link.label}
					</a>
				{/each}
				<a
					href={getWhatsappLink()}
					target="_blank"
					rel="noopener noreferrer"
					onclick={closeMobile}
					class="mt-2 rounded-full bg-linear-to-r from-orion-500 to-orion-400 px-5 py-3 text-center text-sm font-semibold text-white"
				>
					<i class="fa-brands fa-whatsapp mr-2"></i>Comprar Ahora
				</a>
			</div>
		</div>
	{/if}
</nav>
