import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const storeMapUrl = "https://maps.app.goo.gl/dibtLbHpZtXDd39cA";
const storeMapEmbedUrl =
  "https://www.google.com/maps?q=-20.0307317%2C-48.9299518&z=17&output=embed";

export const metadata: Metadata = {
  title: "Sobre a Center Bikes Elétricas",
  description:
    "Conheça a Center Bikes: bikes elétricas, triciclos, peças, acessórios e manutenção especializada.",
};

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className={diagonal ? "arrow-diagonal" : undefined}
    >
      <path
        d={diagonal ? "M7 17 17 7M7 7h10v10" : "M4 12h15m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <main className="about-page">
      <div className="announcement">
        <span>Vendas, manutenção e peças para sua mobilidade elétrica</span>
        <a href={storeMapUrl} target="_blank" rel="noopener noreferrer">
          Visite nossa loja <ArrowIcon diagonal />
        </a>
      </div>

      <header className="site-header">
        <Link
          className="brand"
          href="/"
          aria-label="Center Bikes Elétricas - página inicial"
        >
          <Image
            className="brand-logo"
            src="/logo.jpg"
            alt=""
            width={96}
            height={96}
          />
          <span className="brand-name">
            CENTER BIKES
            <small>ELÉTRICAS</small>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Navegação principal">
          <Link href="/#modelos">Scooters</Link>
          <Link href="/sobre" aria-current="page">
            Sobre a loja
          </Link>
        </nav>
        <div className="header-actions">
          <Link className="header-contact" href="/#contato">
            Fale com a gente <ArrowIcon diagonal />
          </Link>
        </div>
      </header>

      <section className="about-hero">
        <div className="about-copy">
          <p className="eyebrow">
            <span /> SOBRE A CENTER BIKES
          </p>
          <h1>
            Mobilidade elétrica.
            <br />
            <em>De perto.</em>
          </h1>
          <p>
            Na Center Bikes você encontra bikes elétricas, triciclos, peças e
            acessórios. E conta com manutenção feita por técnico especializado.
          </p>
          <div className="about-actions">
            <Link className="button button-dark" href="#servicos">
              Conheça os serviços <ArrowIcon />
            </Link>
            <a
              className="text-link"
              href={storeMapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Como chegar <ArrowIcon diagonal />
            </a>
          </div>
        </div>
        <figure className="about-photo-wrap">
          <Image
            className="about-photo"
            src="/image_loja.jpg"
            alt="Fachada da loja Center Bikes Elétricas."
            fill
            preload
            sizes="(max-width: 760px) 100vw, 50vw"
          />
          <figcaption className="about-photo-caption">
            A loja Center Bikes Elétricas
          </figcaption>
        </figure>
      </section>

      <section className="about-services" id="servicos">
        <div className="about-services-inner">
          <div className="about-services-intro">
            <p className="eyebrow">
              <span /> O QUE VOCÊ ENCONTRA
            </p>
            <h2>
              Da escolha ao cuidado,
              <br />
              <em>no mesmo lugar.</em>
            </h2>
          </div>
          <div className="about-service-list">
            <article className="about-service-item">
              <h3>Bikes elétricas</h3>
              <p>Opções para diferentes rotinas e trajetos.</p>
            </article>
            <article className="about-service-item">
              <h3>Triciclos</h3>
              <p>Alternativas elétricas para conhecer na loja.</p>
            </article>
            <article className="about-service-item">
              <h3>Peças e acessórios</h3>
              <p>Itens para equipar e cuidar da sua bike elétrica.</p>
            </article>
            <article className="about-service-item">
              <h3>Manutenção especializada</h3>
              <p>Atendimento com técnico especializado.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="about-visit">
        <div className="about-visit-copy">
          <p className="eyebrow">
            <span /> PASSE NA LOJA
          </p>
          <h2>Conheça de perto.</h2>
          <p>Estamos prontos para ajudar você a encontrar seu próximo caminho.</p>
          <a
            className="button button-dark"
            href={storeMapUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Abrir no Google Maps <ArrowIcon diagonal />
          </a>
        </div>
        <div className="about-map">
          <iframe
            title="Mapa interativo da Center Bikes Elétricas"
            src={storeMapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>

      <footer className="site-footer about-footer">
        <Link
          className="brand footer-brand"
          href="/"
          aria-label="Center Bikes Elétricas - página inicial"
        >
          <Image
            className="brand-logo"
            src="/logo.jpg"
            alt=""
            width={96}
            height={96}
          />
          <span className="brand-name">
            CENTER BIKES
            <small>ELÉTRICAS</small>
          </span>
        </Link>
        <p>Mobilidade elétrica para o seu dia a dia.</p>
        <nav className="footer-links" aria-label="Links da loja">
          <Link href="/">Página inicial</Link>
          <Link href="/#modelos">Scooters</Link>
          <a href={storeMapUrl} target="_blank" rel="noopener noreferrer">
            Como chegar
          </a>
        </nav>
        <span className="copyright">© 2026 Center Bikes Elétricas</span>
      </footer>
    </main>
  );
}
