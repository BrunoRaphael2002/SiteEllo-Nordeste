import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

const navItems = [
  { label: "Sobre", href: "#sobre" },
  { label: "Soluções", href: "#solucoes" },
  { label: "Tecnologia", href: "#tecnologia" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Dúvidas", href: "#duvidas" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="container site-header__inner">
        <a className="site-header__brand" href="#inicio" onClick={closeMenu} aria-label="Ello Nordeste — início">
          <img src={logo} alt="Ello Administração de Condomínios" />
        </a>

        <nav className="site-header__nav" aria-label="Navegação principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a
            className="site-header__client"
            href="https://grupoello2017.superlogica.net/clients/areadocondomino/"
            target="_blank"
            rel="noreferrer"
          >
            Área do condomínio <ArrowUpRight size={16} />
          </a>
          <a className="button button--header" href="#diagnostico">Solicitar proposta</a>
        </div>

        <button
          className="site-header__toggle"
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      <div className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`} id="mobile-menu">
        <nav aria-label="Navegação móvel">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
          ))}
          <a href="https://grupoello2017.superlogica.net/clients/areadocondomino/" target="_blank" rel="noreferrer" onClick={closeMenu}>
            Área do condomínio <ArrowUpRight size={17} />
          </a>
          <a className="button button--primary button--full" href="#diagnostico" onClick={closeMenu}>Solicitar proposta</a>
        </nav>
      </div>
    </header>
  );
}
