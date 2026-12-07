import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ProductGallery from "../../components/product-gallery";
import ProductHighlights from "../../components/product-highlights";
import ProductPayment from "../../components/product-payment";
import ProductRecommendations from "../../components/product-recommendations";
import ScooterArt from "../../components/scooter-art";
import { products } from "../../products";

const storeMapUrl = "https://maps.app.goo.gl/dibtLbHpZtXDd39cA";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return { title: "Produto não encontrado | Center Bikes" };
  }

  return {
    title: `${product.name} | Center Bikes Elétricas`,
    description: `${product.description} Potência ${product.power}, autonomia ${product.range} e velocidade de ${product.speed}.`,
  };
}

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

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <main className="product-page">
      <ProductPageHeader />
      <Suspense fallback={<ProductPageFallback />}>
        <ProductContent params={params} />
      </Suspense>
    </main>
  );
}

function ProductPageHeader() {
  return (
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
        <Link href="/#modelos">Modelos</Link>
        <Link href="/sobre">Sobre a loja</Link>
      </nav>
    </header>
  );
}

function ProductPageFallback() {
  return (
    <section
      className="product-detail-shell product-detail-loading"
      aria-busy="true"
      aria-label="Carregando produto"
    >
      <div className="product-breadcrumbs">
        <Link href="/#modelos">Scooters</Link>
        <span aria-hidden="true">/</span>
        <span>Carregando produto</span>
      </div>
      <div className="product-detail-layout">
        <div className="product-detail-loading-visual" aria-hidden="true" />
        <p className="product-detail-loading-message" role="status">
          Carregando os detalhes do modelo…
        </p>
      </div>
    </section>
  );
}

async function ProductContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const specifications = product.specifications ?? [
    { label: "Potência", value: product.power },
    { label: "Autonomia", value: product.range },
    { label: "Velocidade", value: product.speed },
  ];

  return (
    <>
      <section className="product-detail-shell">
        <nav className="product-breadcrumbs" aria-label="Você está em">
          <Link href="/#modelos">Scooters</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="product-detail-layout">
          {product.colorVariants ? (
            <ProductGallery
              badge={product.badge}
              productName={product.name}
              surface={product.surface}
              variants={product.colorVariants}
            />
          ) : (
            <div
              className="product-detail-visual"
              style={{ backgroundColor: product.surface }}
            >
              {product.badge && (
                <span className="product-badge">{product.badge}</span>
              )}
              {product.image ? (
                <Image
                  className="product-detail-photo"
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                />
              ) : (
                <div className="product-detail-art">
                  <ScooterArt color={product.color} />
                </div>
              )}
            </div>
          )}

          <div className="product-detail-copy">
            <p className="eyebrow">
              <span /> {product.category}
            </p>
            <h1>{product.name}</h1>
            <p className="product-detail-description">{product.description}</p>

            <div className="product-detail-offer">
              <div className="product-detail-price">
                <span>Preço</span>
                <div className="product-detail-price-values">
                  {product.oldPrice && <del>{product.oldPrice}</del>}
                  <strong>{product.price}</strong>
                </div>
              </div>
              <Link
                className="button button-dark product-action-button"
                href="/sobre#visite"
              >
                Fale com a equipe <ArrowIcon />
              </Link>
            </div>

            <ProductPayment price={product.price} />

            <p className="product-detail-note">
              Consulte condições e disponibilidade diretamente com a loja.
            </p>
            {product.additionalInfo && (
              <p className="product-additional-info">
                {product.additionalInfo}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="product-specifications">
        <div className="product-specifications-inner">
          <div className="product-specifications-heading">
            <p className="eyebrow">
              <span /> FICHA DO MODELO
            </p>
            <h2>Informações para escolher melhor.</h2>
            <p>Compare os principais dados deste modelo.</p>
          </div>
          <dl className="product-specifications-list">
            {specifications.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ProductHighlights product={product} />

      <ProductRecommendations product={product} />

      <section className="product-page-next">
        <p>Quer comparar com outros modelos?</p>
        <Link className="text-link" href="/#modelos">
          Ver todos os modelos <ArrowIcon diagonal />
        </Link>
      </section>

      <footer className="site-footer">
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
        <p>{product.name}</p>
        <nav className="footer-links" aria-label="Links da loja">
          <Link href="/#modelos">Modelos</Link>
          <Link href="/sobre">Sobre nós</Link>
          <a href={storeMapUrl} target="_blank" rel="noopener noreferrer">
            Como chegar
          </a>
        </nav>
        <span className="copyright">© 2026 Center Bikes Elétricas</span>
      </footer>
    </>
  );
}
