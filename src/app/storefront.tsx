'use client';

import Image from "next/image";
import Link from "next/link";
import PaymentOptions from "./components/payment-options";
import HomeBanner from "./components/home-banner";
import ProductCard from "./components/product-card";
import { useState } from "react";
import { products } from "./products";

const catalogProducts = products.filter(
  (product) => product.showInCatalog,
);
const benefits = [
  { symbol: "↗", text: "Liberdade para ir mais longe" },
  { symbol: "◌", text: "Escolha que faz sentido" },
  { symbol: "⌁", text: "Atendimento de quem entende" },
  { symbol: "✳", text: "Seu ritmo, suas regras" },
];

const catalogCategories = [
  "Todas",
  ...new Set(catalogProducts.map((product) => product.category)),
];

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

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const visibleProducts =
    selectedCategory === "Todas"
      ? catalogProducts
      : catalogProducts.filter((product) => product.category === selectedCategory);

  return (
    <main>
      <div className="announcement">
        <span>Mobilidade inteligente começa aqui</span>
        <a href="#modelos">
          Descubra sua próxima scooter <ArrowIcon />
        </a>
      </div>

      <header className="site-header">
        <a className="brand" href="#" aria-label="Center Bikes Elétricas - início">
          <Image className="brand-logo" src="/logo.jpg" alt="" width={96} height={96} />
          <span className="brand-name">
            CENTER BIKES
            <small>ELÉTRICAS</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#modelos">Scooters</a>
          <Link href="/sobre">A Center Bikes</Link>
        </nav>
      </header>

      <HomeBanner
        image="/banner/x12-azul-tricolor.jpg"
        imageAlt="Scooter elétrica X12 1000W na cor Azul tricolor"
        productName="Scooter elétrica X12 1000W"
        description="Potência, estabilidade e conforto para os trajetos do dia a dia."
        productHref="/produtos/scooter-eletrica-x12-1000w"
      />

      <section className="benefit-strip" aria-label="Vantagens Center Bikes">
        {/* No celular a faixa desliza em loop; a cópia (aria-hidden) fecha o ciclo. */}
        <div className="benefit-track">
          {[false, true].map((isClone) =>
            benefits.map(({ symbol, text }) => (
              <div
                className={isClone ? "benefit-item benefit-clone" : "benefit-item"}
                key={`${isClone ? "copia-" : ""}${text}`}
                aria-hidden={isClone || undefined}
              >
                <span className="benefit-symbol">{symbol}</span>
                <span>{text}</span>
              </div>
            )),
          )}
        </div>
      </section>

      <section className="catalog" id="modelos">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> Catálogo</p>
              <h2>Scooters elétricas</h2>
            </div>
            <p className="section-intro">
              Compare modelos, cores e autonomia para encontrar a scooter certa
              para o seu dia a dia.
            </p>
          </div>

          <div className="catalog-toolbar">
            <div className="category-tabs" role="group" aria-label="Filtrar por categoria">
              {catalogCategories.map((category) => (
                <button
                  className={
                    selectedCategory === category
                      ? "category-tab active"
                      : "category-tab"
                  }
                  type="button"
                  key={category}
                  aria-pressed={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <span className="product-count">
              {visibleProducts.length}{" "}
              {visibleProducts.length === 1 ? "modelo" : "modelos"}
            </span>
          </div>

          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
          <div className="catalog-foot">
            <span>Não sabe qual escolher? A gente te ajuda.</span>
            <Link href="/sobre#visite" className="underlined-link">
              Converse com um especialista <ArrowIcon diagonal />
            </Link>
          </div>
        </div>
      </section>

      <section className="manifesto" id="por-que">
        <div className="manifesto-art">
          <Image
            className="manifesto-photo"
            src="/image_loja.jpg"
            alt="Fachada da loja Center Bikes Elétricas."
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
          />
          <span className="manifesto-caption">O futuro não espera.<br />Ele já está na rua.</span>
        </div>
        <div className="manifesto-copy">
          <p className="eyebrow eyebrow-light"><span /> MAIS QUE UM CAMINHO</p>
          <h2>
            Mova-se diferente.
            <br />
            <em>Sinta a diferença.</em>
          </h2>
          <p>
            Escolher uma scooter elétrica é abrir espaço para uma rotina mais
            simples. Sem complicação, sem barulho — só você e o próximo destino.
          </p>
          <Link href="/sobre" className="button button-light">
            Conheça a Center Bikes <ArrowIcon />
          </Link>
          <div className="manifesto-stat">
            <span className="stat-mark">✳</span>
            <span>Um pequeno passo para você.<br /><strong>Um novo ritmo para a cidade.</strong></span>
          </div>
        </div>
      </section>

      <section className="service-section section-shell" id="sobre">
        <div className="service-heading">
          <p className="eyebrow"><span /> DO PRIMEIRO OI À PRIMEIRA VOLTA</p>
          <h2>Boa escolha. <em>Melhor caminho.</em></h2>
          <p>Uma experiência de compra que acompanha você muito além da loja.</p>
        </div>
        <div className="service-grid">
          <article className="service-card">
            <span className="service-number">01</span>
            <span className="service-icon">↗</span>
            <h3>Escolha com confiança</h3>
            <p>Orientação próxima para encontrar o modelo que combina com o seu dia a dia.</p>
            <Link href="/sobre#visite" aria-label="Saiba mais sobre orientação de compra"><ArrowIcon diagonal /></Link>
          </article>
          <article className="service-card">
            <span className="service-number">02</span>
            <span className="service-icon">⌁</span>
            <h3>Cuidado de verdade</h3>
            <p>Conte com uma equipe que entende de mobilidade elétrica e está ao seu lado.</p>
            <Link href="/sobre#visite" aria-label="Saiba mais sobre atendimento"><ArrowIcon diagonal /></Link>
          </article>
          <article className="service-card">
            <span className="service-number">03</span>
            <span className="service-icon">✳</span>
            <h3>Seu próximo destino</h3>
            <p>Descubra uma forma mais leve de se deslocar e aproveite mais a cidade.</p>
            <a href="#modelos" aria-label="Conheça os modelos"><ArrowIcon diagonal /></a>
          </article>
        </div>
      </section>

      <PaymentOptions />

      <footer className="site-footer">
        <a className="brand footer-brand" href="#" aria-label="Center Bikes Elétricas - início">
          <Image className="brand-logo" src="/logo.jpg" alt="" width={96} height={96} />
          <span className="brand-name">
            CENTER BIKES
            <small>ELÉTRICAS</small>
          </span>
        </a>
        <p>Seu próximo caminho começa aqui.</p>
        <div className="footer-links">
          <a href="#modelos">Scooters</a>
          <Link href="/sobre">Sobre nós</Link>
          <a href="https://maps.app.goo.gl/dibtLbHpZtXDd39cA" target="_blank" rel="noopener noreferrer">
            Como chegar
          </a>
        </div>
        <nav className="footer-socials" aria-label="Redes sociais de exemplo">
          <a
            href="https://www.instagram.com/centerbikes.exemplo/"
            target="_blank"
            rel="noopener noreferrer"
            title="Exemplo: substitua pelo perfil oficial"
          >
            Instagram
          </a>
          <a
            href="https://www.tiktok.com/@centerbikes.exemplo"
            target="_blank"
            rel="noopener noreferrer"
            title="Exemplo: substitua pelo perfil oficial"
          >
            TikTok
          </a>
          <a
            href="https://www.youtube.com/@centerbikes.exemplo"
            target="_blank"
            rel="noopener noreferrer"
            title="Exemplo: substitua pelo canal oficial"
          >
            YouTube
          </a>
        </nav>
        <span className="copyright">© 2026 Center Bikes Elétricas</span>
      </footer>
    </main>
  );
}
