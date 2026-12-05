export const FAMEUXARTE_DISCORD_URL = "https://discord.gg/JGdX9db9q";
export const FAMEUXARTE_INNER_CIRCLE_URL = ""; // Placeholder, checkout URL coming soon
export const FAMEUXARTE_WHATSAPP_NUMBER = "918921487385";
export const FAMEUXARTE_COMMISSION_RATE = 0.30;

export function getWhatsAppEnquiryUrl(message?: string): string {
  const defaultMsg =
    "Hi Fameuxarte, I'd like help selecting an original artwork for my space.";
  return `https://wa.me/${FAMEUXARTE_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message || defaultMsg
  )}`;
}
