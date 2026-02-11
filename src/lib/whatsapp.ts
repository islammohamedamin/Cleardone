const WHATSAPP_NUMBER = '966XXXXXXXXX';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=`;

export function getWhatsAppLink(message: string = '') {
    return `${WHATSAPP_URL}${encodeURIComponent(message)}`;
}
