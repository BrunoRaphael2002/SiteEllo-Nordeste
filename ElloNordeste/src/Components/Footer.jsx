import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import logo from "../assets/logorv.png";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__main">
        <div className="site-footer__brand">
          <a href="#inicio" aria-label="Voltar ao início">
            <img src={logo} alt="Ello Administração de Condomínios" />
          </a>
          <p>Gestão condominial com experiência, transparência e cuidado desde 1987.</p>
          <span>Tranquilidade é saber que seu condomínio está em boas mãos.</span>
        </div>

        <div className="site-footer__column">
          <h2>Navegação</h2>
          <a href="#sobre">Sobre a Ello</a>
          <a href="#solucoes">Soluções</a>
          <a href="#tecnologia">Tecnologia</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#diagnostico">Solicitar proposta</a>
        </div>

        <div className="site-footer__column">
          <h2>Acesso rápido</h2>
          <a href="https://grupoello2017.superlogica.net/clients/areadocondomino/" target="_blank" rel="noreferrer">
            Área do condomínio <ArrowUpRight size={15} />
          </a>
          <a href="#video">Vídeo institucional</a>
          <a href="#duvidas">Dúvidas frequentes</a>
        </div>

        <div className="site-footer__column site-footer__contact">
          <h2>Fale com a Ello</h2>
          <a href="tel:+5583991316577"><Phone size={17} /> (83) 99131-6577</a>
          <a href="mailto:cristiano@ellonordeste.com.br"><Mail size={17} /> cristiano@ellonordeste.com.br</a>
          <a href="https://maps.app.goo.gl/3ionWZcNC3yXSW3t5" target="_blank" rel="noreferrer">
            <MapPin size={17} /> Av. Maria Rosa, 1458<br />Manaíra, João Pessoa — PB
          </a>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>© {new Date().getFullYear()} Ello Nordeste. Todos os direitos reservados.</p>
        <p>Administração de condomínios em João Pessoa e região.</p>
      </div>
    </footer>
  );
}
