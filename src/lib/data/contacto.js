/**
 * contacto.js
 * Datos de contacto y redes sociales.
 */

export const contacto = {
	whatsapp: {
		numero: '3135509441',
		display: '313 550 9441',
		link: 'https://wa.me/573135509441',
		mensaje: 'Hola, me interesa un producto de Orion Store 🚀',
		icono: 'fa-brands fa-whatsapp'
	},
	instagram: {
		usuario: '@_orionstore.online',
		link: 'https://www.instagram.com/_orionstore.online',
		icono: 'fa-brands fa-instagram'
	}
};

/**
 * Genera el link de WhatsApp con mensaje pre-escrito.
 * @param {string} [mensaje] - Mensaje personalizado opcional.
 * @returns {string} URL de WhatsApp.
 */
export function getWhatsappLink(mensaje) {
	const msg = encodeURIComponent(mensaje || contacto.whatsapp.mensaje);
	return `${contacto.whatsapp.link}?text=${msg}`;
}
