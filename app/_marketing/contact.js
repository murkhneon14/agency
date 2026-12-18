// One place for the studio's contact details, used across the site.
export const CONTACT_PHONE_DISPLAY = "+91 70045 84141";
export const CONTACT_PHONE_TEL = "tel:+917004584141";

const WHATSAPP_NUMBER = "917004584141";

export function whatsappLink(message = "Hi 8bitbrains, I'd like to start a project.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const START_PROJECT_LINK = whatsappLink("Hi 8bitbrains, I'd like to start a project.");
export const SEND_MESSAGE_LINK = whatsappLink("Hi 8bitbrains, I have a question.");

// Fill in the Udyam (MSME) registration number to show it in the footer.
export const MSME_NUMBER = "UDYAM-AR-10-0007555";
