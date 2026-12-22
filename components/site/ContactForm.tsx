import { WhatsAppRequest } from "./WhatsAppContact";

export default function ContactForm({ whatsapp }: { whatsapp: string }) {
  return <WhatsAppRequest whatsapp={whatsapp} detailed />;
}
