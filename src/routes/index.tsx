import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/")({
  component: Home,
});

// ─── Dados - edite aqui ───────────────────────────────────────────────────────

const WHATSAPP = "5581991182545";

const UNITS = [
  { name: "Unidade Candeias", address: "Rua Exemplo, 123 - Candeias" },
  { name: "Unidade Barra de Jangada", address: "Rua Exemplo, 456 - Barra de Jangada" },
];

const SERVICES = [
  {
    name: "Corte Simples",
    price: "R$ 35",
    description: "Corte clássico com acabamento perfeito no pente ou na máquina.",
  },
  {
    name: "Corte + Barba",
    price: "R$ 60",
    description: "Combo completo: corte estiloso mais modelagem e hidratação da barba.",
  },
  {
    name: "Barba",
    price: "R$ 30",
    description: "Aparar, modelar e hidratar a barba com navalha e toalha quente.",
  },
  {
    name: "Corte Infantil",
    price: "R$ 25",
    description: "Atendimento cuidadoso para os pequenos clientes da casa.",
  },
  {
    name: "Relaxamento",
    price: "R$ 45",
    description: "Tratamento para alisar, hidratar e dar leveza aos fios.",
  },
  {
    name: "Pigmentação",
    price: "R$ 50",
    description: "Cobertura natural dos fios brancos na barba ou no cabelo.",
  },
];

const AMENITIES = [
  {
    icon: "📶",
    title: "Wi-Fi Gratuito",
    description: "Internet de alta velocidade disponível para todos os clientes.",
  },
  {
    icon: "📺",
    title: "TV com Esportes",
    description: "Acompanhe os jogos ao vivo enquanto aguarda seu atendimento.",
  },
  {
    icon: "❄️",
    title: "Ar-condicionado",
    description: "Ambiente climatizado para o máximo conforto em qualquer estação.",
  },
  {
    icon: "☕",
    title: "Bebidas Cortesia",
    description: "Café, água gelada e suco à disposição durante a espera.",
  },
  {
    icon: "🅿️",
    title: "Estacionamento",
    description: "Vaga conveniente em frente ao estabelecimento.",
  },
  {
    icon: "🎵",
    title: "Música Ambiente",
    description: "Trilha sonora selecionada para uma experiência relaxante.",
  },
];

const REVIEWS = [
  {
    name: "Carlos Silva",
    stars: 5,
    text: "Melhor barbearia da cidade! O Maciel manda muito bem, saí exatamente do jeito que queria. Recomendo demais!",
  },
  {
    name: "Rafael Oliveira",
    stars: 5,
    text: "Atendimento top, ambiente muito agradável. Já sou cliente fiel há mais de 2 anos e nunca me decepcionei.",
  },
  {
    name: "Pedro Santos",
    stars: 5,
    text: "Corte preciso, barba impecável e ambiente ótimo. O atendimento é de primeira, vale cada centavo!",
  },
  {
    name: "André Costa",
    stars: 5,
    text: "Profissionalismo do início ao fim. O Maciel tem um dom para corte de cabelo, saio sempre satisfeito.",
  },
];

const INSTAGRAM = "macielbarbearia"; // Substitua pelo @ real
const EMAIL = "contato@macielbarbearia.com.br"; // Substitua pelo e-mail real

// ─── Background pattern ───────────────────────────────────────────────────────

const BARBER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><g fill="none" stroke="#F5C518" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(112,8) rotate(35,20,22)"><circle cx="10" cy="10" r="9"/><circle cx="10" cy="34" r="9"/><line x1="17" y1="5" x2="50" y2="1"/><line x1="17" y1="39" x2="50" y2="43"/><circle cx="28" cy="22" r="3" fill="#F5C518"/></g><g transform="translate(5,112) rotate(-15,26,9)"><rect x="0" y="0" width="52" height="18" rx="3"/><rect x="0" y="0" width="12" height="18" rx="2" fill="#F5C518" fill-opacity="0.2"/><line x1="12" y1="0" x2="12" y2="18"/></g></g></svg>`;

const BARBER_BG_URI = `url("data:image/svg+xml,${encodeURIComponent(BARBER_SVG)}")`;

function BarberBg({ opacity = 0.07 }: { opacity?: number }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none select-none"
      style={{
        backgroundImage: BARBER_BG_URI,
        backgroundRepeat: "repeat",
        backgroundSize: "200px 200px",
        opacity,
      }}
    />
  );
}

// ─── Componentes ─────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Agendamento", href: "#agendamento" },
  { label: "Ambiente", href: "#ambiente" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-darker shadow-lg shadow-black/60 border-b border-gold/10"
          : "bg-darker/70 backdrop-blur-md"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center h-24">
        {/* Logo - canto esquerdo */}
        <a href="#inicio" className="shrink-0">
          <img
            src="/maciel.png"
            alt="Maciel Barbearia"
            className="h-[115px] w-[115px] object-contain"
          />
        </a>

        {/* Links - centralizados */}
        <ul className="hidden md:flex items-center gap-8 flex-1 justify-center">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-muted-light hover:text-gold transition-colors duration-200 text-sm font-medium tracking-wider uppercase"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Espaço reservado para alinhar links ao centro no desktop */}
        <div className="hidden md:block shrink-0 w-[100px]" />

        {/* Mobile toggle */}
        <div className="md:hidden flex-1 flex justify-end">
          <button
            className="text-white text-2xl p-1"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Abrir menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-charcoal border-t border-gold/20 px-6 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white hover:text-gold transition-colors text-sm uppercase tracking-widest py-1"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-darker overflow-hidden"
    >
      <BarberBg opacity={0.08} />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-16">
        <motion.img
          src="/maciel.png"
          alt="Maciel Barbearia"
          className="w-[300px] h-[300px] object-contain mx-auto mb-10 drop-shadow-2xl"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        />

        <motion.h1
          className="text-6xl md:text-8xl font-black text-white mb-4 leading-tight"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Maciel <span className="text-gold">Barbearia</span>
        </motion.h1>

        <motion.p
          className="text-muted-light text-xl md:text-2xl mb-12 tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Estilo, precisão e cuidado em cada detalhe
        </motion.p>

        {/* Unidades */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-14"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          {UNITS.map((u, i) => (
            <>
              <div key={u.name} className="flex items-start gap-3 text-white/75 text-left">
                <span className="text-gold text-2xl mt-0.5">📍</span>
                <div className="text-base">
                  <div className="text-gold font-bold text-lg">{u.name}</div>
                  <div>{u.address}</div>
                </div>
              </div>
              {i < UNITS.length - 1 && (
                <div className="hidden sm:block w-px h-12 bg-gold/25" />
              )}
            </>
          ))}
        </motion.div>

        <motion.a
          href={`https://wa.me/${WHATSAPP}?text=Olá! Gostaria de agendar um horário na Maciel Barbearia.`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-gold text-darker font-black px-14 py-5 rounded-full text-base uppercase tracking-widest hover:bg-gold-light transition-all duration-200 hover:scale-105 shadow-xl shadow-gold/20"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.6 }}
        >
          Agendar Agora
        </motion.a>
      </div>

      {/* Scroll hint */}
      <a href="#agendamento" className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-gold/60 transition-colors duration-300">
        <span className="text-xs uppercase tracking-widest">Role para baixo</span>
        <motion.svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-6 h-6"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <polyline points="6 9 12 15 18 9" />
        </motion.svg>
      </a>
    </section>
  );
}

function SectionTitle({
  title,
  highlight,
  subtitle,
}: {
  title: string;
  highlight: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center mb-14">
      <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
        {title} <span className="text-gold">{highlight}</span>
      </h2>
      {subtitle && (
        <p className="text-muted text-base max-w-lg mx-auto">{subtitle}</p>
      )}
      <div className="w-14 h-0.5 bg-gold mx-auto mt-5" />
    </div>
  );
}

function ServiceCard({ service }: { service: (typeof SERVICES)[0] }) {
  const msg = encodeURIComponent(
    `Olá! Gostaria de agendar: ${service.name} (${service.price})`
  );

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="bg-charcoal border border-white/5 rounded-2xl p-7 flex flex-col items-center text-center hover:border-gold/35 transition-colors duration-300 group"
    >
      <h3 className="text-white text-lg font-bold mb-2 group-hover:text-gold transition-colors">
        {service.name}
      </h3>
      <p className="text-muted text-sm leading-relaxed mb-5 flex-1">
        {service.description}
      </p>
      <div className="text-gold text-3xl font-black mb-5">{service.price}</div>
      <a
        href={`https://wa.me/${WHATSAPP}?text=${msg}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-[#25D366] text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-[#1DAA55] transition-colors duration-200 w-full justify-center"
      >
        <WhatsAppIcon />
        Agendar via WhatsApp
      </a>
    </motion.div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.108.552 4.088 1.515 5.8L0 24l6.335-1.498A11.934 11.934 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.003-1.368l-.36-.213-3.715.878.938-3.618-.233-.373A9.786 9.786 0 012.182 12c0-5.413 4.404-9.818 9.818-9.818 5.413 0 9.818 4.405 9.818 9.818 0 5.414-4.405 9.818-9.818 9.818z" />
    </svg>
  );
}

function AgendamentoSection() {
  return (
    <section id="agendamento" className="relative overflow-hidden pt-40 pb-32 bg-darker">
      <BarberBg />
      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <SectionTitle
          title="Nossos"
          highlight="Serviços"
          subtitle="Escolha o serviço e agende diretamente pelo WhatsApp"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((s) => (
            <ServiceCard key={s.name} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function AmbienteSection() {
  return (
    <section id="ambiente" className="relative overflow-hidden pt-48 pb-40 bg-darker">
      <BarberBg />
      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <SectionTitle
          title="O Que Nosso"
          highlight="Ambiente Oferece"
          subtitle="Conforto e qualidade para a sua melhor experiência"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {AMENITIES.map((a) => (
            <motion.div
              key={a.title}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-dark rounded-2xl p-10 border border-white/5 hover:border-gold/30 transition-colors duration-300 flex gap-6 items-start"
            >
              <span className="text-5xl shrink-0">{a.icon}</span>
              <div>
                <h3 className="text-white font-bold text-xl mb-2">{a.title}</h3>
                <p className="text-muted text-base leading-relaxed">
                  {a.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          fill={i < count ? "#F5C518" : "#2a2a2a"}
          className="w-4 h-4"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

function SobreNosSection() {
  return (
    <section id="sobre" className="relative overflow-hidden pt-40 pb-32 bg-darker">
      <BarberBg />
      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <SectionTitle title="Sobre" highlight="Nós" />

        <p className="text-muted-light text-center max-w-3xl mx-auto leading-relaxed mb-16 text-lg">
          A Maciel Barbearia nasceu da paixão pelo bem-estar e estilo masculino.
          Com anos de experiência, oferecemos um atendimento personalizado que vai
          além do corte, é uma experiência completa de cuidado e confiança. Nosso
          ambiente foi pensado para que você se sinta à vontade e saia renovado a
          cada visita.
        </p>

        <h3 className="text-center text-white font-bold text-2xl mb-10">
          O que nossos clientes dizem
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {REVIEWS.map((r) => (
            <motion.div
              key={r.name}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-charcoal rounded-2xl p-7 border border-white/5 hover:border-gold/30 transition-colors duration-300 flex flex-col"
            >
              <Stars count={r.stars} />
              <p className="text-muted-light text-sm leading-relaxed mb-5 flex-1">
                "{r.text}"
              </p>
              <div className="flex items-center gap-3 pt-3 border-t border-white/5">
                <div className="w-9 h-9 rounded-full bg-gold/15 flex items-center justify-center text-gold font-black text-base shrink-0">
                  {r.name[0]}
                </div>
                <span className="text-white text-sm font-semibold">
                  {r.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon,
  title,
  lines,
  link,
}: {
  icon: string;
  title: string;
  lines: string[];
  link?: string;
}) {
  const inner = (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="bg-charcoal rounded-2xl p-10 text-center border border-white/5 hover:border-gold/30 transition-colors duration-300 h-full"
    >
      <div className="text-5xl mb-5">{icon}</div>
      <h3 className="text-gold font-bold mb-3 text-base uppercase tracking-widest">
        {title}
      </h3>
      {lines.map((l) => (
        <p key={l} className="text-white/70 text-base leading-relaxed">
          {l}
        </p>
      ))}
    </motion.div>
  );

  return link ? (
    <a href={link} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    inner
  );
}

function ContatoSection() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden pt-20 pb-32 bg-darker"
    >
      <BarberBg />
      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <SectionTitle
          title="Entre em"
          highlight="Contato"
          subtitle="Estamos aqui para atendê-lo"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mx-auto mb-14">
          {UNITS.map((u) => (
            <ContactCard
              key={u.name}
              icon="📍"
              title={u.name}
              lines={[u.address]}
            />
          ))}
          <ContactCard
            icon="📱"
            title="WhatsApp"
            lines={["(81) 99118-2545"]}
            link={`https://wa.me/${WHATSAPP}`}
          />
          <ContactCard
            icon="📸"
            title="Instagram"
            lines={[`@${INSTAGRAM}`]}
            link={`https://instagram.com/${INSTAGRAM}`}
          />
        </div>

        {/* E-mail */}
        <p className="text-center text-muted text-sm mt-8">
          📧{" "}
          <a
            href={`mailto:${EMAIL}`}
            className="hover:text-gold transition-colors"
          >
            {EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-darker py-6 text-center">
      <p className="text-muted text-xs tracking-wide">
        © {new Date().getFullYear()} Maciel Barbearia. Todos os direitos
        reservados.
      </p>
    </footer>
  );
}

function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AgendamentoSection />
      <AmbienteSection />
      <SobreNosSection />
      <ContatoSection />
      <Footer />
    </main>
  );
}
