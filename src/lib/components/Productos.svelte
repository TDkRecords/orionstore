<script>
	import { categorias } from "$lib/data/productos.js";
	import { productosSeccion } from "$lib/data/textos.js";
	import { getWhatsappLink } from "$lib/data/contacto.js";

	let activeCategory = $state(categorias[0].id);
	let visible = $state(false);
	let sectionEl;

	// Active image index for each product card: { [productId]: number }
	let cardImageIndices = $state({});

	// Modal Lightbox state
	let modalProduct = $state(null);
	let modalImageIndex = $state(0);

	let touchStartX = 0;
	let touchEndX = 0;

	let activeCat = $derived(categorias.find((c) => c.id === activeCategory));

	function getActiveIndex(productId) {
		return cardImageIndices[productId] ?? 0;
	}

	function setActiveIndex(productId, index, total) {
		if (index < 0) index = total - 1;
		if (index >= total) index = 0;
		cardImageIndices[productId] = index;
	}

	function openModal(producto, index = 0) {
		modalProduct = producto;
		modalImageIndex = index;
		document.body.style.overflow = "hidden";
	}

	function closeModal() {
		modalProduct = null;
		modalImageIndex = 0;
		document.body.style.overflow = "";
	}

	function prevModalImage() {
		if (!modalProduct?.imagenes?.length) return;
		modalImageIndex =
			(modalImageIndex - 1 + modalProduct.imagenes.length) %
			modalProduct.imagenes.length;
	}

	function nextModalImage() {
		if (!modalProduct?.imagenes?.length) return;
		modalImageIndex = (modalImageIndex + 1) % modalProduct.imagenes.length;
	}

	function handleKeyDown(e) {
		if (!modalProduct) return;
		if (e.key === "Escape") closeModal();
		if (e.key === "ArrowLeft") prevModalImage();
		if (e.key === "ArrowRight") nextModalImage();
	}

	function handleTouchStart(e) {
		touchStartX = e.changedTouches[0].screenX;
	}

	function handleTouchEnd(e) {
		touchEndX = e.changedTouches[0].screenX;
		handleSwipe();
	}

	function handleSwipe() {
		const diff = touchStartX - touchEndX;
		if (Math.abs(diff) > 40) {
			if (diff > 0) {
				nextModalImage();
			} else {
				prevModalImage();
			}
		}
	}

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

<svelte:window onkeydown={handleKeyDown} />

<section
	id="productos"
	class="relative overflow-hidden py-16 sm:py-28"
	bind:this={sectionEl}
>
	<!-- Background glow -->
	<div class="pointer-events-none absolute inset-0">
		<div
			class="absolute -right-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-orion-700/10 blur-[140px] sm:h-125 sm:w-125"
		></div>
		<div
			class="absolute -left-40 bottom-10 h-80 w-80 rounded-full bg-orion-500/10 blur-[130px]"
		></div>
	</div>

	<div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Section Header -->
		<div
			class="mb-10 text-center sm:mb-16 {visible
				? 'animate-slide-up'
				: 'opacity-0'}"
		>
			<span
				class="mb-3 inline-block rounded-full bg-orion-500/10 px-3.5 py-1 text-xs font-semibold tracking-[0.2em] text-orion-400 uppercase sm:mb-4"
			>
				Catálogo Exclusivo
			</span>
			<h2
				class="font-display text-shadow-glow mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
			>
				{productosSeccion.titulo}
			</h2>
			<p
				class="mx-auto max-w-2xl px-2 text-sm leading-relaxed text-gray-400 sm:text-base"
			>
				{productosSeccion.subtitulo}
			</p>
		</div>

		<!-- Category Selector (Mobile Horizontal Scroll / Desktop Wrap) -->
		<div
			class="mb-8 flex items-center justify-start gap-2 overflow-x-auto px-2 py-2 sm:mb-12 sm:justify-center sm:gap-3 sm:px-0 no-scrollbar {visible
				? 'animate-fade-in'
				: 'opacity-0'}"
			style="animation-delay: 0.15s;"
		>
			{#each categorias as cat}
				<button
					onclick={() => (activeCategory = cat.id)}
					class="group flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-all duration-300 sm:px-6 sm:py-3 sm:text-sm active:scale-95
						{activeCategory === cat.id
						? 'bg-linear-to-r from-orion-500 to-orion-400 text-white shadow-lg shadow-orion-500/30'
						: 'glass text-gray-300 hover:text-white hover:bg-white/10'}"
				>
					<i
						class="{cat.icono} text-sm transition-transform duration-300 group-hover:scale-110 sm:text-base"
					></i>
					<span>{cat.nombre}</span>
				</button>
			{/each}
		</div>

		<!-- Category Description -->
		{#if activeCat}
			<div class="mb-8 text-center sm:mb-10">
				<p class="px-4 text-xs text-gray-400 italic sm:text-sm">
					{activeCat.descripcion}
				</p>
			</div>
		{/if}

		<!-- Products Grid -->
		{#if activeCat}
			<div
				class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6"
			>
				{#each activeCat.productos as producto, i (producto.id || producto.nombre)}
					{@const currentImgIdx = getActiveIndex(producto.id)}
					{@const totalImgs = producto.imagenes?.length || 0}
					<div
						class="glass gradient-border group flex flex-col justify-between overflow-hidden rounded-2xl p-4 transition-all duration-500 hover:-translate-y-1 hover:shadow-orion sm:p-5 animate-scale-in"
						style="animation-delay: {i * 0.06}s;"
					>
						<div>
							<!-- Product Image Container -->
							<div
								class="relative mb-4 aspect-square w-full overflow-hidden rounded-xl bg-dark-300/80"
							>
								{#if totalImgs > 0}
									<button
										type="button"
										class="relative block h-full w-full cursor-zoom-in text-left focus:outline-none"
										onclick={() =>
											openModal(producto, currentImgIdx)}
										aria-label="Ver imagen ampliada de {producto.nombre}"
									>
										<img
											src={producto.imagenes[
												currentImgIdx
											]}
											alt="{producto.nombre} - Foto {currentImgIdx +
												1}"
											class="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
											loading="lazy"
										/>
									</button>

									<!-- Zoom Icon Overlay on Hover -->
									<button
										type="button"
										onclick={() =>
											openModal(producto, currentImgIdx)}
										class="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-dark-400/80 text-white/80 backdrop-blur-md transition-all duration-300 hover:bg-orion-500 hover:text-white sm:opacity-0 sm:group-hover:opacity-100"
										aria-label="Ampliar galería"
									>
										<i class="fa-solid fa-expand text-xs"
										></i>
									</button>

									<!-- Multiple Images Badging and Switchers -->
									{#if totalImgs > 1}
										<!-- Photo Count Badge -->
										<div
											class="pointer-events-none absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur-md"
										>
											<i
												class="fa-regular fa-image text-[10px]"
											></i>
											<span
												>{currentImgIdx +
													1}/{totalImgs}</span
											>
										</div>

										<!-- Arrows for desktop / quick switcher -->
										<div
											class="pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:pointer-events-auto"
										>
											<button
												type="button"
												onclick={(e) => {
													e.stopPropagation();
													setActiveIndex(
														producto.id,
														currentImgIdx - 1,
														totalImgs,
													);
												}}
												class="flex h-7 w-7 items-center justify-center rounded-full bg-dark-500/80 text-white shadow-md backdrop-blur-sm transition-all hover:bg-orion-500 hover:scale-110"
												aria-label="Foto anterior"
											>
												<i
													class="fa-solid fa-chevron-left text-[10px]"
												></i>
											</button>
											<button
												type="button"
												onclick={(e) => {
													e.stopPropagation();
													setActiveIndex(
														producto.id,
														currentImgIdx + 1,
														totalImgs,
													);
												}}
												class="flex h-7 w-7 items-center justify-center rounded-full bg-dark-500/80 text-white shadow-md backdrop-blur-sm transition-all hover:bg-orion-500 hover:scale-110"
												aria-label="Siguiente foto"
											>
												<i
													class="fa-solid fa-chevron-right text-[10px]"
												></i>
											</button>
										</div>

										<!-- Dots Indicator -->
										<div
											class="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/40 px-2 py-1 backdrop-blur-sm"
										>
											{#each producto.imagenes as _, dotIdx}
												<button
													type="button"
													onclick={(e) => {
														e.stopPropagation();
														setActiveIndex(
															producto.id,
															dotIdx,
															totalImgs,
														);
													}}
													class="h-1.5 rounded-full transition-all duration-300 {dotIdx ===
													currentImgIdx
														? 'w-4 bg-orion-400'
														: 'w-1.5 bg-white/40 hover:bg-white/70'}"
													aria-label="Ir a foto {dotIdx +
														1}"
												></button>
											{/each}
										</div>
									{/if}
								{:else}
									<!-- Fallback Icon if no image -->
									<div
										class="flex h-full w-full items-center justify-center bg-linear-to-br from-orion-500/10 to-orion-700/5"
									>
										<i
											class="{producto.icono} text-4xl text-orion-400"
										></i>
									</div>
								{/if}
							</div>

							<!-- Title and Details -->
							<div class="mb-3">
								<h3
									class="font-display mb-1.5 text-base font-bold text-white transition-colors duration-300 group-hover:text-orion-300 sm:text-lg"
								>
									{producto.nombre}
								</h3>
								<p
									class="line-clamp-2 text-xs leading-relaxed text-gray-400 sm:text-sm"
								>
									{producto.descripcion}
								</p>
							</div>

							<!-- Tags (Color / Variantes) -->
							<div class="mb-4 flex flex-wrap gap-1.5">
								{#if producto.color}
									<span
										class="inline-flex items-center gap-1 rounded-md bg-orion-500/15 px-2.5 py-0.5 text-[11px] font-medium text-orion-300"
									>
										<i
											class="fa-solid fa-palette text-[9px]"
										></i>
										{producto.color}
									</span>
								{/if}
								{#if producto.variantes}
									{#each producto.variantes as v}
										<span
											class="inline-flex items-center rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-medium text-gray-300"
										>
											{v}
										</span>
									{/each}
								{/if}
							</div>
						</div>

						<!-- Action Buttons -->
						<div
							class="mt-auto flex flex-col gap-2 pt-2 border-t border-white/5 sm:flex-row"
						>
							<a
								href={getWhatsappLink(
									`¡Hola! Me interesa comprar el producto: *${producto.nombre}* de Orion Store.`,
								)}
								target="_blank"
								rel="noopener noreferrer"
								class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-orion-500 to-orion-600 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-orion-500/20 transition-all duration-300 hover:from-orion-400 hover:to-orion-500 hover:shadow-lg hover:shadow-orion-500/30 active:scale-98"
							>
								<i
									class="fa-brands fa-whatsapp text-sm text-green-300"
								></i>
								<span>Pedir por WhatsApp</span>
							</a>

							{#if totalImgs > 1}
								<button
									type="button"
									onclick={() =>
										openModal(producto, currentImgIdx)}
									class="flex items-center justify-center gap-1.5 rounded-xl bg-white/5 px-3 py-2.5 text-xs font-semibold text-gray-300 transition-all duration-300 hover:bg-white/10 hover:text-white"
									aria-label="Ver todas las fotos"
								>
									<i class="fa-regular fa-images text-xs"></i>
									<span class="sm:hidden lg:inline"
										>Fotos ({totalImgs})</span
									>
								</button>
							{/if}
						</div>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</section>

<!-- Fullscreen Product Gallery Modal / Lightbox -->
{#if modalProduct}
	<!-- Modal Backdrop -->
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-xl animate-fade-in"
		role="dialog"
		aria-modal="true"
		aria-label="Galería de {modalProduct.nombre}"
	>
		<!-- Overlay Button to close on click outside -->
		<button
			type="button"
			class="absolute inset-0 h-full w-full cursor-default bg-transparent border-0"
			onclick={closeModal}
			aria-label="Cerrar modal"
		></button>

		<!-- Modal Content Box -->
		<div
			class="glass-strong relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/10 p-4 shadow-2xl sm:p-6 animate-scale-in"
			role="region"
			aria-label="Detalles y fotos de {modalProduct.nombre}"
			ontouchstart={handleTouchStart}
			ontouchend={handleTouchEnd}
		>
			<!-- Modal Header -->
			<div
				class="mb-3 flex items-center justify-between border-b border-white/10 pb-3"
			>
				<div>
					<h3
						class="font-display text-base font-bold text-white sm:text-xl"
					>
						{modalProduct.nombre}
					</h3>
					<p class="text-xs text-gray-400">
						Foto {modalImageIndex + 1} de {modalProduct.imagenes
							.length}
					</p>
				</div>
				<button
					type="button"
					onclick={closeModal}
					class="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-300 transition-all hover:bg-orion-500 hover:text-white active:scale-95"
					aria-label="Cerrar modal"
				>
					<i class="fa-solid fa-xmark text-base"></i>
				</button>
			</div>

			<!-- Main Image View Area -->
			<div
				class="relative flex min-h-65 flex-1 items-center justify-center overflow-hidden rounded-2xl bg-dark-500/70 p-4 sm:min-h-90"
			>
				<img
					src={modalProduct.imagenes[modalImageIndex]}
					alt="{modalProduct.nombre} vista ampliada"
					class="max-h-[50vh] w-auto max-w-full object-contain drop-shadow-2xl transition-all duration-300"
				/>

				<!-- Arrow Controls -->
				{#if modalProduct.imagenes.length > 1}
					<button
						onclick={prevModalImage}
						class="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-dark-400/80 text-white shadow-lg backdrop-blur-md transition-all hover:bg-orion-500 hover:scale-110 active:scale-90 sm:left-4"
						aria-label="Imagen anterior"
					>
						<i class="fa-solid fa-chevron-left text-sm"></i>
					</button>
					<button
						onclick={nextModalImage}
						class="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-dark-400/80 text-white shadow-lg backdrop-blur-md transition-all hover:bg-orion-500 hover:scale-110 active:scale-90 sm:right-4"
						aria-label="Imagen siguiente"
					>
						<i class="fa-solid fa-chevron-right text-sm"></i>
					</button>
				{/if}
			</div>

			<!-- Thumbnail Navigation Strip -->
			{#if modalProduct.imagenes.length > 1}
				<div
					class="mt-3 flex items-center justify-center gap-2 overflow-x-auto py-1 no-scrollbar"
				>
					{#each modalProduct.imagenes as img, idx}
						<button
							onclick={() => (modalImageIndex = idx)}
							class="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border-2 bg-dark-400 transition-all duration-200 sm:h-14 sm:w-14
								{idx === modalImageIndex
								? 'border-orion-400 shadow-md shadow-orion-500/40 scale-105'
								: 'border-transparent opacity-60 hover:opacity-100'}"
						>
							<img
								src={img}
								alt="Miniatura {idx + 1}"
								class="h-full w-full object-contain p-1"
							/>
						</button>
					{/each}
				</div>
			{/if}

			<!-- Modal Footer CTA -->
			<div
				class="mt-4 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-3 sm:flex-row"
			>
				<p class="hidden text-xs text-gray-400 sm:block">
					{modalProduct.descripcion}
				</p>
				<a
					href={getWhatsappLink(
						`¡Hola! Estoy viendo las fotos de *${modalProduct.nombre}* en Orion Store y deseo hacer un pedido.`,
					)}
					target="_blank"
					rel="noopener noreferrer"
					class="flex w-full items-center justify-center gap-2 rounded-full bg-linear-to-r from-orion-500 to-orion-400 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-orion-500/30 transition-all duration-300 hover:scale-105 active:scale-95 sm:w-auto sm:text-sm"
				>
					<i class="fa-brands fa-whatsapp text-lg text-green-300"></i>
					<span>Comprar Ahora por WhatsApp</span>
				</a>
			</div>
		</div>
	</div>
{/if}
