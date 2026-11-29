/*
 * SITE CONFIGURATION — edit this file to change the WhatsApp number site-wide.
 *
 * whatsappNumber: international format, digits only, no "+", spaces or dashes.
 *   Malaysia example: 011-7606 5509  ->  601176065509
 *
 * Every WhatsApp link on the site is also written into the HTML with this
 * number, so links still work if JavaScript is off. If you change the number
 * here, JavaScript updates all links automatically; to change the HTML
 * fallback too, search-and-replace "601176065509" across all .html files.
 */
window.EASTEL_CONFIG = {
  whatsappNumber: "601176065509",
  whatsappDisplay: "011-7606 5509"
};
