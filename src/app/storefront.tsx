'use client';

import Image from "next/image";
import Link from "next/link";
import ScooterArt from "./components/scooter-art";
import { useState } from "react";
import { products } from "./products";
import type { Product, ProductColorVariant } from "./products";

const catalogProducts = products.filter(
  (product) => product.showInCatalog,
);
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

function ProductCard({ product }: { product: Product }) {
  const [selectedVariant, setSelectedVariant] = useState<ProductColorVariant | undefined>(
    product.colorVariants?.[0],
  );
  const image = selectedVariant?.image ?? product.image;
  const href = `/produtos/${product.slug}`;

  return (
    <article className="store-product-card">
      <div className="store-product-media">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <Link
          className="store-product-image-link"
          href={href}
          aria-label={`Ver ${product.name}`}
        >
          {image ? (
            <Image
              className="store-product-photo"
              src={image}
              alt={`${product.name}${selectedVariant ? `, cor ${selectedVariant.name}` : ""}`}
              fill
              sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
            />
          ) : (
            <div className="store-product-illustration">
              <ScooterArt color={product.color} />
            </div>
          )}
        </Link>
      </div>

      <div className="store-product-content">
        <h3 className="store-product-title">
          <Link href={href}>{product.name}</Link>
        </h3>
        <p className="store-product-description">{product.description}</p>

        {product.colorVariants && product.colorVariants.length > 1 && (
          <div className="store-product-color-control">
            <p>
              Cor: <strong>{selectedVariant?.name}</strong>
            </p>
            <div
              className="store-product-swatches"
              role="group"
              aria-label={`Cores disponíveis para ${product.name}`}
            >
              {product.colorVariants.map((variant) => (
                <button
                  className="store-product-swatch"
                  type="button"
                  key={variant.image}
                  aria-label={`Selecionar cor ${variant.name} de ${product.name}`}
                  aria-pressed={selectedVariant?.image === variant.image}
                  onClick={() => setSelectedVariant(variant)}
                  style={{ background: variant.swatch }}
                />
              ))}
            </div>
          </div>
        )}

        <dl className="store-product-specs">
          <div>
            <dt>Potência</dt>
            <dd>{product.power}</dd>
          </div>
          <div>
            <dt>Autonomia</dt>
            <dd>{product.range}</dd>
          </div>
          <div>
            <dt>Velocidade</dt>
            <dd>{product.speed}</dd>
          </div>
        </dl>

        <div className="store-product-footer">
          <div className="store-product-price">
            {product.oldPrice && <del>{product.oldPrice}</del>}
            <span>Preço</span>
            <strong>{product.price}</strong>
          </div>
          <Link className="store-product-cta product-action-button" href={href}>
            Ver produto <ArrowIcon diagonal />
          </Link>
        </div>
      </div>
    </article>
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
          <a href="#por-que">Por que elétrica?</a>
          <Link href="/sobre">A Center Bikes</Link>
        </nav>
        <div className="header-actions">
          <a className="header-contact" href="#contato">
            Fale com a gente <ArrowIcon diagonal />
          </a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span /> UM NOVO JEITO DE IR</p>
          <h1>
            A cidade é sua.
            <br />
            <em>Vá mais longe.</em>
          </h1>
          <p className="hero-description">
            Scooters elétricas para transformar cada caminho em uma escolha mais
            leve, prática e cheia de liberdade.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#modelos">
              Encontre a sua <ArrowIcon />
            </a>
            <a className="text-link" href="#por-que">
              Por que elétrica? <ArrowIcon diagonal />
            </a>
          </div>
          <div className="hero-note">
            <span className="note-icon">✳</span>
            <span>Menos trânsito. Mais vida no caminho.</span>
          </div>
        </div>
        <div className="hero-art-wrap">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <span className="hero-sticker">LIBERDADE<br />EM MOVIMENTO</span>
          <div className="hero-art">
            <ScooterArt color="#5cf02f" />
          </div>
          <div className="hero-spec">
            <span>01 / 04</span>
            <span className="spec-line" />
            <span>CB CITY 350</span>
          </div>
          <span className="hero-scribble">100% elétrica</span>
        </div>
      </section>

      <section className="benefit-strip" aria-label="Vantagens Center Bikes">
        <div><span className="benefit-symbol">↗</span><span>Liberdade para ir mais longe</span></div>
        <div><span className="benefit-symbol">◌</span><span>Escolha que faz sentido</span></div>
        <div><span className="benefit-symbol">⌁</span><span>Atendimento de quem entende</span></div>
        <div><span className="benefit-symbol">✳</span><span>Seu ritmo, suas regras</span></div>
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
            <a href="#contato" className="underlined-link">
              Converse com um especialista <ArrowIcon diagonal />
            </a>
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
            <a href="#contato" aria-label="Saiba mais sobre orientação de compra"><ArrowIcon diagonal /></a>
          </article>
          <article className="service-card">
            <span className="service-number">02</span>
            <span className="service-icon">⌁</span>
            <h3>Cuidado de verdade</h3>
            <p>Conte com uma equipe que entende de mobilidade elétrica e está ao seu lado.</p>
            <a href="#contato" aria-label="Saiba mais sobre atendimento"><ArrowIcon diagonal /></a>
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

      <section className="contact-banner" id="contato">
        <div>
          <p className="eyebrow eyebrow-light"><span /> PRONTO PARA MUDAR DE ROTA?</p>
          <h2>O próximo caminho<br /><em>começa com você.</em></h2>
        </div>
        <div className="contact-actions">
          <a className="button button-light" href="#modelos">
            Encontre sua scooter <ArrowIcon />
          </a>
          <a
            className="contact-map-link"
            href="https://maps.app.goo.gl/dibtLbHpZtXDd39cA"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver a loja no Google Maps <ArrowIcon diagonal />
          </a>
        </div>
        <span className="contact-spark">✳</span>
      </section>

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
          <a href="#contato">Contato</a>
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
