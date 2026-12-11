export const SITE_CONFIG = {
  brandName: "Codeit",
  tagline: "Website Seru yang Bikin Chat WhatsApp Terus Nyala",
  whatsappNumber: "6285157642994",
  whatsappDisplay: "+62 851-5764-2994",
  email: "justusecodeit@gmail.com",
  instagram: "@usecodeit",
  workingHours: "Senin - Sabtu, 09.00 - 20.00 WIB",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
