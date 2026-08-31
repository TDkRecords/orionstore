/**
 * productos.js
 * Diccionarios de productos organizados por categoría.
 * Cada producto tiene: id, nombre, descripcion, icono, imagenes, color/variantes.
 */

export const categorias = [
	{
		id: 'audifonos',
		nombre: 'Audífonos Inalámbricos',
		icono: 'fa-solid fa-headphones',
		descripcion: 'Sonido premium sin cables. Diseño, potencia y libertad.',
		productos: [
			{
				id: 'tws-minimalistas',
				nombre: 'TWS Minimalistas',
				descripcion: 'Diseño minimalista en color blanco, sonido cristalino, cancelación pasiva y conexión estable Bluetooth 5.3.',
				icono: 'fa-solid fa-headphones-simple',
				color: 'Blanco',
				imagenes: [
					'/img/productos/TWS_Minimalista_1.png',
					'/img/productos/TWS_Minimalista_2.png',
					'/img/productos/TWS_Minimalista_3.png'
				]
			},
			{
				id: 'tws-negro',
				nombre: 'TWS Pro Black',
				descripcion: 'Audífonos TWS en color negro mate con graves profundos, estuche compacto y ajuste ergonómico seguro.',
				icono: 'fa-solid fa-headphones-simple',
				color: 'Negro',
				imagenes: [
					'/img/productos/TWS_Audifonos_1.png',
					'/img/productos/TWS_Audifonos_2.png',
					'/img/productos/TWS_Audifonos_3.png'
				]
			},
			{
				id: 'gaming-x15-rgb',
				nombre: 'Gaming X15 RGB',
				descripcion: 'Experiencia gamer definitiva con iluminación dinámica RGB, modo juego con latencia ultra baja y micrófono HD.',
				icono: 'fa-solid fa-gamepad',
				color: 'RGB Gaming',
				imagenes: [
					'/img/productos/X15_Audifonos_1.png',
					'/img/productos/X15_Audifonos_2.png',
					'/img/productos/X15_Audifonos_3.png'
				]
			},
			{
				id: 's20-pantalla',
				nombre: 'S20 con Pantalla LED',
				descripcion: 'Audífonos inalámbricos de alta definición con indicador de batería LED en tiempo real y powerbank integrado.',
				icono: 'fa-solid fa-display',
				color: 'Blanco / Negro',
				imagenes: [
					'/img/productos/S20_Audifonos_1.png',
					'/img/productos/S20_Audifonos_2.png',
					'/img/productos/S20_Audifonos_3.png'
				]
			}
		]
	},
	{
		id: 'cables',
		nombre: 'Cables y Adaptadores',
		icono: 'fa-solid fa-plug',
		descripcion: 'Conectividad sin límites. Carga ultra rápida y transferencia de datos de alta velocidad.',
		productos: [
			{
				id: 'cable-usbc-trenzado',
				nombre: 'Cable Trenzado USB-C',
				descripcion: 'Cable de carga rápida blindado en nylon trenzado de alta durabilidad, conectores reforzados anti-quiebre.',
				icono: 'fa-solid fa-bolt',
				imagenes: [
					'/img/productos/CableCarga_USBC_1.png',
					'/img/productos/CableCarga_USBC_2.png'
				]
			},
			{
				id: 'cable-ethernet-rj45',
				nombre: 'Cable Ethernet Cat6',
				descripcion: 'Cable de red de alta velocidad RJ45 para conexión a internet estable sin pérdida de paquetes ni interferencias.',
				icono: 'fa-solid fa-network-wired',
				imagenes: [
					'/img/productos/Cable_Ethernet.png'
				]
			},
			{
				id: 'adaptador-sata-usb',
				nombre: 'Adaptador SATA III a USB',
				descripcion: 'Conecta discos duros HDD y SSD de 2.5" directamente a tu laptop o PC por USB con velocidad UASP.',
				icono: 'fa-solid fa-hard-drive',
				imagenes: [
					'/img/productos/SATA3_USB_1.png',
					'/img/productos/SATA3_USB_2.png'
				]
			},
			{
				id: 'adaptador-ethernet-usb',
				nombre: 'Adaptador Ethernet a USB',
				descripcion: 'Tarjeta de red externa para conectar internet por cable a computadores, laptops o consolas sin puerto LAN.',
				icono: 'fa-solid fa-ethernet',
				imagenes: [
					'/img/productos/Adaptador_Ethernet_1.png',
					'/img/productos/Adaptador_Ethernet_2.png',
					'/img/productos/Adaptador_Ethernet_3.png'
				]
			},
			{
				id: 'bloque-carga-multi-usb',
				nombre: 'Bloque de Carga Inteligente',
				descripcion: 'Cargador múltiple de pared con 4 puertos (2 USB-A + 2 USB-C 3.0) con protección térmica y chip de carga inteligente.',
				icono: 'fa-solid fa-charging-station',
				imagenes: [
					'/img/productos/BloqueCarga_MultiUSB_1.png',
					'/img/productos/BloqueCarga_MultiUSB_2.png'
				]
			},
			{
				id: 'hub-usb-pro',
				nombre: 'Hub de Carga Pro 12 Puertos',
				descripcion: 'Estación de carga masiva de alta potencia: 6 puertos USB-A 3.0 y 6 puertos USB-C 3.0 para alimentar múltiples dispositivos.',
				icono: 'fa-solid fa-server',
				imagenes: [
					'/img/productos/Hub_USB_1.png',
					'/img/productos/Hub_USB_2.png'
				]
			}
		]
	},
	{
		id: 'luces',
		nombre: 'Luces LED',
		icono: 'fa-solid fa-lightbulb',
		descripcion: 'Ilumina y ambienta tu espacio con estilo. Tecnología RGB, control remoto y máxima eficiencia.',
		productos: [
			{
				id: 'lampara-led-3modos',
				nombre: 'Lámpara LED 3 Modos',
				descripcion: 'Lámpara de escritorio versátil con 3 temperaturas de color (cálida, neutra y fría) y control de brillo táctil.',
				icono: 'fa-solid fa-lamp-desk',
				imagenes: [
					'/img/productos/Lampara_1.png',
					'/img/productos/Lampara_2.png'
				]
			},
			{
				id: 'tiras-led-rgb',
				nombre: 'Tiras LED RGB con Control',
				descripcion: 'Tira de luces LED RGB multicolor con múltiples modos de luz y efectos, incluye control remoto inalámbrico.',
				icono: 'fa-solid fa-wand-magic-sparkles',
				variantes: ['5M', '10M', '15M', '20M'],
				imagenes: [
					'/img/productos/Tira_LED_1.png',
					'/img/productos/Tira_LED_2.png',
					'/img/productos/Tira_LED_3.png',
					'/img/productos/Tira_LED_4.png',
					'/img/productos/Tira_LED_5.png',
					'/img/productos/Tira_LED_6.png',
					'/img/productos/ControlRemoto_LED.png',
					'/img/productos/ControlRemoto_2.png'
				]
			},
			{
				id: 'barra-led-rgb',
				nombre: 'Barra LED RGB Gamer',
				descripcion: 'Barra de iluminación ambiental con efectos dinámicos rítmicos para setup gaming, TV o escritorio.',
				icono: 'fa-solid fa-bars-progress',
				imagenes: [
					'/img/productos/Barra_LED_1.png',
					'/img/productos/Barra_LED_2.png',
					'/img/productos/Barra_LED_3.png'
				]
			},
			{
				id: 'bombillas-led',
				nombre: 'Bombillas LED de Alta Potencia',
				descripcion: 'Bombillas LED de bajo consumo energético, larga vida útil y distribución uniforme de luz de alta luminosidad.',
				icono: 'fa-regular fa-lightbulb',
				imagenes: [
					'/img/productos/Bombilla_LED_1.png',
					'/img/productos/Bombilla_LED_2.png',
					'/img/productos/Bombilla_LED_3.png',
					'/img/productos/Bombilla_LED_4.png',
					'/img/productos/Bombilla_LED_5.png',
					'/img/productos/Bombilla_LED_6.png'
				]
			}
		]
	}
];
