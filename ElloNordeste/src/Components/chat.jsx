import { MessageCircle } from "lucide-react";

const message = encodeURIComponent(
  "Olá, equipe Ello! Quero entender como melhorar a gestão do meu condomínio.",
);

export default function ChatWidget() {
  return (
    <a
      className="whatsapp-float"
      href={`https://wa.me/5583991316577?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com a Ello pelo WhatsApp"
    >
      <span>Fale com a Ello</span>
      <MessageCircle size={26} fill="currentColor" />
    </a>
  );
}
