<script>
	import { seo } from '$lib/data/textos.js';
	import Navbar from '$lib/components/Navbar.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import Beneficios from '$lib/components/Beneficios.svelte';
	import Productos from '$lib/components/Productos.svelte';
	import Contacto from '$lib/components/Contacto.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import FloatingWhatsapp from '$lib/components/FloatingWhatsapp.svelte';
</script>

<svelte:head>
	<title>{seo.titulo}</title>
	<meta name="description" content={seo.descripcion} />
	<meta name="keywords" content={seo.keywords} />
	<meta property="og:title" content={seo.titulo} />
	<meta property="og:description" content={seo.descripcion} />
	<meta property="og:type" content="website" />
</svelte:head>

<Navbar />

<main>
	<Hero />
	<Beneficios />
	<Productos />
	<Contacto />
</main>

<Footer />

<FloatingWhatsapp />
