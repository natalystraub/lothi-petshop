/**
 * Número do WhatsApp da loja, só dígitos com DDI e DDD (ex.: `'5541912345678'`).
 * Em branco, o link abre o WhatsApp com a mensagem pronta e deixa a pessoa
 * escolher para quem enviar.
 */
export const WHATSAPP_NUMBER = ''

/**
 * Monta o link do WhatsApp com uma mensagem inicial.
 *
 * @param message Texto que já vem preenchido na conversa.
 * @returns URL `wa.me` com a mensagem codificada.
 */
export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
