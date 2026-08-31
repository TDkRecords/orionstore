/**
 * productos.js
 * Diccionarios de productos organizados por categoría.
 * Cada producto tiene: nombre, descripcion, icono (FontAwesome class).
 */

export const categorias = [
	{
		id: 'audifonos',
		nombre: 'Audífonos Inalámbricos',
		icono: 'fa-solid fa-headphones',
		descripcion: 'Sonido premium sin cables. Diseño, potencia y libertad.',
		productos: [
			{
				nombre: 'TWS Minimalistas',
				descripcion: 'Diseño minimalista en color blanco, sonido cristalino y conexión estable.',
				icono: 'fa-solid fa-headphones-simple',
				color: 'blanco'
			},
			{
				nombre: 'TWS Negro',
				descripcion: 'Audífonos TWS en color negro con graves profundos y ajuste ergonómico.',
				icono: 'fa-solid fa-headphones-simple',
				color: 'negro'
			},
			{
				nombre: 'Gaming X15 RGB',
				descripcion: 'Experiencia gaming con iluminación RGB dinámica y latencia ultra baja.',
				icono: 'fa-solid fa-gamepad',
				color: 'rgb'
			},
			{
				nombre: 'S20 con Pantalla',
				descripcion: 'TWS con pantalla LED integrada, disponible en blanco y negro.',
				icono: 'fa-solid fa-display',
				color: 'blanco/negro'
			}
		]
	},
	{
		id: 'cables',
		nombre: 'Cables y Adaptadores',
		icono: 'fa-solid fa-plug',
		descripcion: 'Conectividad sin límites. Carga rápida y transferencia de datos.',
		productos: [
			{
				nombre: 'Cable Trenzado USB-C',
				descripcion: 'Cable de carga trenzado resistente, compatible con carga rápida USB-C.',
				icono: 'fa-solid fa-cable-car'
			},
			{
				nombre: 'Adaptador SATA III a USB',
				descripcion: 'Conecta discos duros SATA directamente a tu PC vía USB.',
				icono: 'fa-solid fa-hard-drive'
			},
			{
				nombre: 'Adaptador Ethernet a USB',
				descripcion: 'Internet por cable en cualquier dispositivo con puerto USB.',
				icono: 'fa-solid fa-ethernet'
			},
			{
				nombre: 'Bloque de Carga Inteligente',
				descripcion: '4 puertos: 2 USB-A y 2 USB-C 3.0 para carga simultánea.',
				icono: 'fa-solid fa-charging-station'
			},
			{
				nombre: 'Hub de Carga Pro',
				descripcion: '12 puertos de alta velocidad: 6 USB-A 3.0 y 6 USB-C 3.0.',
				icono: 'fa-solid fa-bolt'
			}
		]
	},
	{
		id: 'luces',
		nombre: 'Luces LED',
		icono: 'fa-solid fa-lightbulb',
		descripcion: 'Ilumina tu espacio con estilo. RGB, inteligentes y eficientes.',
		productos: [
			{
				nombre: 'Lámpara LED 3 Modos',
				descripcion: 'Lámpara versátil con 3 modos de iluminación: cálida, neutra y fría.',
				icono: 'fa-solid fa-lamp-desk'
			},
			{
				nombre: 'Tiras LED RGB',
				descripcion: 'Tiras LED con control remoto. Disponibles en 5M, 10M, 15M y 20M.',
				icono: 'fa-solid fa-wand-magic-sparkles',
				variantes: ['5M', '10M', '15M', '20M']
			},
			{
				nombre: 'Barra LED RGB',
				descripcion: 'Barra LED RGB para setup gaming o decoración de escritorio.',
				icono: 'fa-solid fa-bars-progress'
			},
			{
				nombre: 'Bombillas LED',
				descripcion: 'Bombillas LED de bajo consumo y alta luminosidad.',
				icono: 'fa-regular fa-lightbulb'
			}
		]
	}
];
