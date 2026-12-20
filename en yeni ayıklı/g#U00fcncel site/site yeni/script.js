const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const whatsappNumber = (typeof KAYA_WHATSAPP_NUMBER !== "undefined" ? String(KAYA_WHATSAPP_NUMBER) : "").replace(/\D/g, "");
const productName = typeof KAYA_PRODUCT_NAME !== "undefined" ? KAYA_PRODUCT_NAME : "Sıfırdan Dijital Ticarete Başlangıç Rehberi";
const productPrice = typeof KAYA_PRODUCT_PRICE !== "undefined" ? KAYA_PRODUCT_PRICE : 199;
const isConfigured = /^90\d{10}$/.test(whatsappNumber);

function makeWhatsAppLink(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

const orderMessage = `Merhaba, ${productName} adlı PDF e-kitabı ${productPrice} TL fiyatla satın almak istiyorum. Sipariş öncesi satıcı, ödeme, teslimat ve satış koşulları hakkında bilgi alabilir miyim?`;
const contactMessage = `Merhaba, KAYA E-TİCARET & PAZARLAMA ve ${productName} hakkında bilgi almak istiyorum.`;

function setWhatsAppButton(id, message, fallbackText) {
  const button = document.getElementById(id);
  if (!button) return;
  if (isConfigured) {
    button.href = makeWhatsAppLink(message);
    button.target = "_blank";
    button.rel = "noopener noreferrer";
    button.setAttribute("aria-label", fallbackText);
  } else {
    button.href = "#satinal";
    button.addEventListener("click", (event) => {
      event.preventDefault();
      alert("WhatsApp bağlantısı ayarlanmamış. Site klasöründeki config.js dosyasında ülke koduyla birlikte 12 haneli numarayı kontrol et.");
    });
  }
}

setWhatsAppButton("buyButton", orderMessage, "WhatsApp üzerinden sipariş talebi gönder");
setWhatsAppButton("contactButton", contactMessage, "WhatsApp üzerinden iletişime geç");
