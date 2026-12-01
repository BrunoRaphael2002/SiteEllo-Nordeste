import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  CirclePlay,
  Clock3,
  FileCheck2,
  Headphones,
  Landmark,
  MapPin,
  MessageCircle,
  MonitorCheck,
  Play,
  ShieldCheck,
  Sparkles,
  Users,
  WalletCards,
  X,
} from "lucide-react";
import { motion } from "framer-motion";

import Header from "./Components/header";
import Footer from "./Components/Footer";
import ChatWidget from "./Components/chat";

import heroVideo from "./assets/video.mp4";
import facadeImage from "./assets/frente.png";
import receptionImage from "./assets/recepcao01.png";
import officeImage from "./assets/recepcao02.jpeg";
import founderImage from "./assets/CEO.webp";
import appImage from "./assets/superlogicaapp.png";
import googlePlayImage from "./assets/Gplay.png";
import appStoreImage from "./assets/ios.png";

import "./App.css";

const WHATSAPP_NUMBER = "5583991316577";

const serviceCards = [
  {
    icon: Building2,
    title: "Administração completa",
    description:
      "Rotinas administrativas, contratos, documentos e suporte próximo ao síndico em uma gestão feita para a realidade do seu condomínio.",
    tag: "Gestão personalizada",
  },
  {
    icon: MonitorCheck,
    title: "Portaria virtual 24h",
    description:
      "Central própria de monitoramento, operação contínua e tecnologia para ampliar o controle de acessos e a segurança das áreas comuns.",
    tag: "Central própria",
    featured: true,
  },
  {
    icon: WalletCards,
    title: "Financeiro transparente",
    description:
      "Previsão orçamentária, fluxo de caixa, acompanhamento da inadimplência e prestação de contas com documentos digitalizados.",
    tag: "Mais previsibilidade",
  },
  {
    icon: ShieldCheck,
    title: "Rede jurídica especializada",
    description:
      "Acesso a profissionais especializados para decisões mais seguras, prevenção de riscos e conflitos condominiais, conforme contratação específica.",
    tag: "Segurança jurídica",
  },
  {
    icon: Users,
    title: "Pessoas e operação",
    description:
      "Seleção, folha, encargos, supervisão de equipes, acompanhamento de prestadores e rotinas operacionais do condomínio.",
    tag: "Equipe preparada",
  },
  {
    icon: FileCheck2,
    title: "Assembleias e documentação",
    description:
      "Apoio presencial ou virtual, secretaria dos trabalhos, atas, malote e organização dos documentos da administração.",
    tag: "Tudo organizado",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Escuta e diagnóstico",
    description:
      "Entendemos a estrutura, as dores da gestão e as prioridades do seu condomínio.",
  },
  {
    number: "02",
    title: "Plano sob medida",
    description:
      "Desenhamos uma proposta com os serviços e o nível de suporte que fazem sentido.",
  },
  {
    number: "03",
    title: "Transição organizada",
    description:
      "Planejamos documentos, comunicação e rotinas para uma mudança segura e tranquila.",
  },
  {
    number: "04",
    title: "Gestão próxima",
    description:
      "Acompanhamos resultados e necessidades com atendimento humano e tecnologia.",
  },
];

const historicReferences = [
  "Solar Tambaú",
  "Bessa Shopping",
  "Mercado de Artesanato da Paraíba",
  "Manaíra Tower",
  "Golden Flat",
  "Comercial Manaíra",
  "Aqualux Resort",
  "Empresarial Metropolitan",
];

const faqs = [
  {
    question: "A Ello trabalha com um pacote igual para todos?",
    answer:
      "Não. A proposta é construída de acordo com a estrutura, as necessidades e as particularidades de cada condomínio. O objetivo é oferecer o suporte certo, sem transformar a gestão em uma linha de produção.",
  },
  {
    question: "Como funciona a portaria virtual?",
    answer:
      "A solução combina controle de acessos, monitoramento de áreas comuns e operação remota pela central própria da Ello, 24 horas por dia. A implantação depende de uma avaliação técnica do prédio.",
  },
  {
    question: "Os condôminos têm acesso digital às informações?",
    answer:
      "Sim. Documentos, prestações de contas, boletos, atas e comunicados podem ser consultados pela área digital do condomínio, com acesso individualizado.",
  },
  {
    question: "A Ello participa das assembleias?",
    answer:
      "A equipe pode apoiar assembleias presenciais ou virtuais, secretariar os trabalhos e cuidar da lavratura da ata, conforme o escopo definido para o condomínio.",
  },
  {
    question: "Como solicitar uma proposta?",
    answer:
      "Preencha o diagnóstico no fim desta página ou fale diretamente pelo WhatsApp. Com algumas informações sobre o condomínio, a equipe consegue orientar o próximo passo.",
  },
];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
};

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function SectionHeading({ eyebrow, title, description, align = "left", light = false }) {
  return (
    <div className={`section-heading section-heading--${align} ${light ? "section-heading--light" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function VideoModal({ onClose }) {
  return (
    <div className="video-modal" role="dialog" aria-modal="true" aria-label="Vídeo institucional da Ello Nordeste">
      <button className="video-modal__backdrop" type="button" onClick={onClose} aria-label="Fechar vídeo" />
      <div className="video-modal__content">
        <button className="video-modal__close" type="button" onClick={onClose} aria-label="Fechar vídeo">
          <X size={22} />
        </button>
        <video controls autoPlay playsInline poster={facadeImage}>
          <source src={heroVideo} type="video/mp4" />
          Seu navegador não suporta vídeo HTML5.
        </video>
      </div>
    </div>
  );
}

function LeadForm() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "Olá, equipe Ello! Gostaria de solicitar uma análise para o meu condomínio.",
      "",
      `Nome: ${form.get("name")}`,
      `Condomínio: ${form.get("condominium")}`,
      `Bairro/cidade: ${form.get("location")}`,
      `Quantidade aproximada de unidades: ${form.get("units")}`,
      `Principal necessidade: ${form.get("need")}`,
    ].join("\n");

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <div className="lead-form__grid">
        <label>
          <span>Seu nome</span>
          <input name="name" type="text" placeholder="Como podemos chamar você?" required />
        </label>
        <label>
          <span>Nome do condomínio</span>
          <input name="condominium" type="text" placeholder="Ex.: Residencial Atlântico" required />
        </label>
        <label>
          <span>Bairro ou cidade</span>
          <input name="location" type="text" placeholder="Ex.: Manaíra, João Pessoa" required />
        </label>
        <label>
          <span>Número de unidades</span>
          <select name="units" defaultValue="" required>
            <option value="" disabled>Selecione uma faixa</option>
            <option value="Até 30 unidades">Até 30 unidades</option>
            <option value="31 a 80 unidades">31 a 80 unidades</option>
            <option value="81 a 150 unidades">81 a 150 unidades</option>
            <option value="Mais de 150 unidades">Mais de 150 unidades</option>
          </select>
        </label>
      </div>
      <label>
        <span>Qual é a principal necessidade hoje?</span>
        <select name="need" defaultValue="" required>
          <option value="" disabled>Escolha a prioridade do condomínio</option>
          <option value="Trocar a administradora">Trocar a administradora</option>
          <option value="Implantar portaria virtual">Implantar portaria virtual</option>
          <option value="Melhorar financeiro e prestação de contas">Melhorar financeiro e prestação de contas</option>
          <option value="Organizar equipes e operação">Organizar equipes e operação</option>
          <option value="Conhecer todas as soluções">Conhecer todas as soluções</option>
        </select>
      </label>
      <button className="button button--primary button--full" type="submit">
        Receber atendimento pelo WhatsApp
        <ArrowRight size={19} />
      </button>
      <p className="lead-form__privacy">
        <ShieldCheck size={15} /> Seus dados serão usados apenas para este atendimento.
      </p>
    </form>
  );
}

function App() {
  const [videoOpen, setVideoOpen] = useState(false);

  const openWhatsapp = () => {
    window.open(
      whatsappLink("Olá, equipe Ello! Quero entender como melhorar a gestão do meu condomínio."),
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />

      <main id="conteudo">
        <section className="hero" id="inicio">
          <video className="hero__video" autoPlay muted loop playsInline poster={facadeImage} aria-hidden="true">
            <source src={heroVideo} type="video/mp4" />
          </video>
          <div className="hero__scrim" />
          <div className="hero__glow hero__glow--one" />
          <div className="hero__glow hero__glow--two" />

          <div className="container hero__content">
            <motion.div className="hero__copy" initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="hero__badge">
                <span className="status-dot" />
                Administração condominial desde 1987
              </div>
              <h1>
                Seu condomínio em boas mãos. <em>Todos os dias.</em>
              </h1>
              <p>
                Gestão, segurança e tecnologia em uma estrutura completa para dar mais tranquilidade ao síndico e mais confiança aos moradores.
              </p>
              <div className="hero__actions">
                <button className="button button--primary" type="button" onClick={openWhatsapp}>
                  Falar com um especialista
                  <ArrowRight size={19} />
                </button>
                <button className="button button--glass" type="button" onClick={() => setVideoOpen(true)}>
                  <CirclePlay size={20} />
                  Assistir ao vídeo
                </button>
              </div>
              <div className="hero__proof">
                <div className="hero__proof-icon"><BadgeCheck size={21} /></div>
                <p><strong>Experiência que atravessa gerações.</strong> Atendimento próximo, decisões seguras e prestação de contas transparente.</p>
              </div>
            </motion.div>

            <motion.aside className="hero__operations-card" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
              <div className="operations-card__top">
                <span>Operação Ello</span>
                <span className="live-pill"><i /> ao vivo</span>
              </div>
              <div className="operations-card__icon"><MonitorCheck size={30} /></div>
              <h2>Central própria de monitoramento</h2>
              <p>Controle e suporte 24 horas, de domingo a domingo.</p>
              <div className="operations-card__line">
                <Clock3 size={18} />
                <span>Equipe em operação contínua</span>
              </div>
            </motion.aside>
          </div>

          <div className="container hero__metrics" aria-label="Números da Ello Nordeste">
            <div><strong>1987</strong><span>ano de fundação</span></div>
            <div><strong>24h</strong><span>central de monitoramento</span></div>
            <div><strong>50+</strong><span>condomínios na portaria virtual</span></div>
            <div><strong>1 a 1</strong><span>gestão personalizada</span></div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Principais compromissos">
          <div className="container trust-strip__inner">
            <span><Check size={17} /> Segurança jurídica</span>
            <span><Check size={17} /> Conta individualizada</span>
            <span><Check size={17} /> Documentos digitais</span>
            <span><Check size={17} /> Atendimento humano</span>
          </div>
        </section>

        <section className="section story" id="sobre">
          <div className="container story__grid">
            <motion.div className="story__visual" {...reveal}>
              <div className="story__image-main">
                <img src={receptionImage} alt="Recepção e equipe de atendimento da Ello Nordeste" />
              </div>
              <div className="story__image-small">
                <img src={officeImage} alt="Estrutura interna da sede da Ello Nordeste" />
              </div>
              <div className="story__experience">
                <strong>Quase 40</strong>
                <span>anos cuidando de condomínios</span>
              </div>
            </motion.div>

            <motion.div className="story__content" {...reveal}>
              <SectionHeading
                eyebrow="Gestão que resolve"
                title="O síndico não precisa carregar tudo sozinho."
                description="A Ello reúne experiência, estrutura própria e uma equipe multidisciplinar para transformar demandas complexas em uma rotina mais organizada, segura e previsível."
              />
              <div className="story__list">
                <div>
                  <CheckCircle2 size={22} />
                  <span><strong>Atendimento personalizado</strong> para as necessidades reais de cada condomínio.</span>
                </div>
                <div>
                  <CheckCircle2 size={22} />
                  <span><strong>Mais clareza para decidir</strong> com informação financeira e documental acessível.</span>
                </div>
                <div>
                  <CheckCircle2 size={22} />
                  <span><strong>Suporte completo ao síndico</strong> nas rotinas administrativas, operacionais e de pessoas.</span>
                </div>
              </div>
              <a className="text-link" href="#solucoes">
                Conheça nossas soluções <ArrowRight size={18} />
              </a>
            </motion.div>
          </div>
        </section>

        <section className="section solutions" id="solucoes">
          <div className="container">
            <motion.div {...reveal}>
              <SectionHeading
                eyebrow="Soluções integradas"
                title="Tudo o que a gestão precisa. Em um só time."
                description="Da administração à segurança, a Ello conecta pessoas, processos e tecnologia para cuidar do condomínio por inteiro."
                align="center"
              />
            </motion.div>
            <div className="services-grid">
              {serviceCards.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.article
                    className={`service-card ${service.featured ? "service-card--featured" : ""}`}
                    key={service.title}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: index * 0.05 }}
                  >
                    <div className="service-card__top">
                      <div className="service-card__icon"><Icon size={25} /></div>
                      <span>{service.tag}</span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a href="#diagnostico" aria-label={`Solicitar proposta para ${service.title}`}>
                      Quero saber mais <ArrowRight size={17} />
                    </a>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section film" id="video">
          <div className="container film__grid">
            <motion.div className="film__copy" {...reveal}>
              <SectionHeading
                eyebrow="Estrutura que você pode ver"
                title="Tecnologia com gente de verdade por trás."
                description="Conheça de perto uma operação preparada para apoiar síndicos, moradores e equipes, todos os dias."
                light
              />
              <ul>
                <li><Headphones size={20} /> Central própria e atendimento contínuo</li>
                <li><MonitorCheck size={20} /> Monitoramento das áreas estratégicas</li>
                <li><ShieldCheck size={20} /> Processos orientados à segurança</li>
              </ul>
              <button className="button button--white" type="button" onClick={() => setVideoOpen(true)}>
                <Play size={18} fill="currentColor" /> Ver vídeo institucional
              </button>
            </motion.div>
            <motion.button className="film__player" type="button" onClick={() => setVideoOpen(true)} aria-label="Reproduzir vídeo institucional" {...reveal}>
              <img src={facadeImage} alt="Fachada da sede própria da Ello Nordeste" />
              <span className="film__player-shade" />
              <span className="film__play"><Play size={27} fill="currentColor" /></span>
              <span className="film__caption">
                <small>Conheça a Ello</small>
                <strong>Assista à nossa história</strong>
              </span>
            </motion.button>
          </div>
        </section>

        <section className="section founder">
          <div className="container founder__grid">
            <motion.div className="founder__portrait" {...reveal}>
              <div className="founder__image-wrap">
                <img src={founderImage} alt="Inaldo Dantas, fundador da Ello Administração de Condomínios" />
              </div>
              <div className="founder__signature">
                <span>Inaldo Dantas</span>
                <small>Fundador da Ello</small>
              </div>
            </motion.div>
            <motion.div className="founder__content" {...reveal}>
              <SectionHeading
                eyebrow="Experiência que orienta"
                title="Conhecimento condominial construído na prática."
                description="Advogado e especialista no segmento desde 1987, Inaldo Dantas fundou a Ello com uma convicção simples: uma boa administração protege o patrimônio e traz tranquilidade para quem vive e trabalha no condomínio."
              />
              <div className="credentials-grid">
                <div><strong>4</strong><span>mandatos à frente do Secovi-PB</span></div>
                <div><strong>500+</strong><span>convenções elaboradas ou atualizadas</span></div>
                <div><strong>3</strong><span>livros publicados para o setor</span></div>
              </div>
              <blockquote>
                “Para nós, o importante é resolver e cuidar de cada condomínio de forma individualizada.”
              </blockquote>
            </motion.div>
          </div>
        </section>

        <section className="section digital" id="tecnologia">
          <div className="container digital__grid">
            <motion.div className="digital__content" {...reveal}>
              <SectionHeading
                eyebrow="Transparência na palma da mão"
                title="Informação acessível para síndicos e moradores."
                description="Uma área digital para acompanhar o que importa, onde estiver, com mais autonomia e menos ruído na comunicação."
              />
              <div className="digital__features">
                <div><FileCheck2 size={21} /><span>Prestação de contas e documentos</span></div>
                <div><WalletCards size={21} /><span>Boletos e posição financeira</span></div>
                <div><MessageCircle size={21} /><span>Comunicados e ocorrências</span></div>
              </div>
              <div className="digital__actions">
                <a className="button button--dark" href="https://grupoello2017.superlogica.net/clients/areadocondomino/" target="_blank" rel="noreferrer">
                  Acessar área do condomínio <ArrowRight size={18} />
                </a>
                <div className="store-links" aria-label="Baixar aplicativo">
                  <a href="https://play.google.com/store/apps/details?id=com.condor.superlogica" target="_blank" rel="noreferrer">
                    <img src={googlePlayImage} alt="Disponível no Google Play" />
                  </a>
                  <a href="https://apps.apple.com/br/app/condom%C3%ADnio-%C3%A1rea-do-cond%C3%B4mino/id1160849001" target="_blank" rel="noreferrer">
                    <img src={appStoreImage} alt="Baixar na App Store" />
                  </a>
                </div>
              </div>
            </motion.div>
            <motion.div className="digital__visual" {...reveal}>
              <div className="digital__orb digital__orb--one" />
              <div className="digital__orb digital__orb--two" />
              <div className="phone-shell">
                <img src={appImage} alt="Aplicativo de acesso à área do condomínio" />
              </div>
              <div className="digital__floating-card digital__floating-card--top">
                <CheckCircle2 size={20} />
                <span><strong>Conta aprovada</strong><small>Documento disponível</small></span>
              </div>
              <div className="digital__floating-card digital__floating-card--bottom">
                <Sparkles size={20} />
                <span><strong>Tudo em um lugar</strong><small>Acesso simples e seguro</small></span>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="references">
          <div className="container references__heading">
            <span>Experiência em diferentes perfis e regiões</span>
            <p>Referências que fazem parte da trajetória da Ello</p>
          </div>
          <div className="references__track" aria-label="Referências históricas de condomínios atendidos">
            {[...historicReferences, ...historicReferences].map((reference, index) => (
              <span key={`${reference}-${index}`}><Building2 size={17} /> {reference}</span>
            ))}
          </div>
        </section>

        <section className="section process" id="como-funciona">
          <div className="container">
            <motion.div {...reveal}>
              <SectionHeading
                eyebrow="Uma mudança sem complicação"
                title="Da primeira conversa à gestão funcionando."
                description="Um processo claro para conhecer o condomínio, organizar a transição e começar com segurança."
                align="center"
              />
            </motion.div>
            <div className="process__grid">
              {processSteps.map((step, index) => (
                <motion.article key={step.number} {...reveal} transition={{ ...reveal.transition, delay: index * 0.08 }}>
                  <span className="process__number">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {index < processSteps.length - 1 && <ArrowRight className="process__arrow" size={20} />}
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq" id="duvidas">
          <div className="container faq__grid">
            <motion.div className="faq__intro" {...reveal}>
              <SectionHeading
                eyebrow="Dúvidas frequentes"
                title="Antes de escolher, vale perguntar."
                description="Reunimos respostas rápidas sobre a gestão e os serviços da Ello."
              />
              <div className="faq__contact">
                <MessageCircle size={24} />
                <div>
                  <strong>Ainda tem alguma dúvida?</strong>
                  <button type="button" onClick={openWhatsapp}>Converse com nossa equipe</button>
                </div>
              </div>
            </motion.div>
            <motion.div className="faq__list" {...reveal}>
              {faqs.map((item) => (
                <details key={item.question}>
                  <summary>
                    <span>{item.question}</span>
                    <ChevronDown size={20} />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="section diagnostic" id="diagnostico">
          <div className="container diagnostic__grid">
            <motion.div className="diagnostic__content" {...reveal}>
              <span className="eyebrow eyebrow--light">Vamos conversar?</span>
              <h2>Conte o que seu condomínio precisa. A Ello mostra o próximo passo.</h2>
              <p>
                Responda quatro perguntas rápidas. Ao enviar, você inicia uma conversa no WhatsApp com todas as informações organizadas para agilizar o atendimento.
              </p>
              <div className="diagnostic__contact-list">
                <a href="tel:+5583991316577"><Headphones size={20} /><span><small>Telefone e WhatsApp</small>(83) 99131-6577</span></a>
                <a href="https://maps.app.goo.gl/3ionWZcNC3yXSW3t5" target="_blank" rel="noreferrer"><MapPin size={20} /><span><small>Sede própria</small>Av. Maria Rosa, 1458 — Manaíra</span></a>
                <a href="mailto:cristiano@ellonordeste.com.br"><Landmark size={20} /><span><small>E-mail comercial</small>cristiano@ellonordeste.com.br</span></a>
              </div>
            </motion.div>
            <motion.div {...reveal}>
              <LeadForm />
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
      <ChatWidget />
      {videoOpen && <VideoModal onClose={() => setVideoOpen(false)} />}
    </>
  );
}

export default App;
