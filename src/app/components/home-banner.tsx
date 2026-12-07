import Image from "next/image";
import Link from "next/link";

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M4 12h15m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type HomeBannerProps = {
  image: string;
  imageAlt: string;
  productName: string;
  description: string;
  productHref: string;
};

/** Banner de apresentação no topo da página inicial, com a foto de um modelo. */
export default function HomeBanner({
  image,
  imageAlt,
  productName,
  description,
  productHref,
}: HomeBannerProps) {
  return (
    <section className="home-banner" aria-labelledby="home-banner-title">
      <div className="home-banner-inner">
        <div className="home-banner-copy">
          <p className="eyebrow">
            <span /> MODELO EM DESTAQUE
          </p>
          <h1 id="home-banner-title">
            Conheça cada
            <br />
            <em>detalhe.</em>
          </h1>
          <p>
            {productName}. {description}
          </p>
          <div className="home-banner-actions">
            <Link className="button button-dark" href={productHref}>
              Ver este modelo <Arrow />
            </Link>
          </div>
        </div>
        <div className="home-banner-media">
          <Image
            src={image}
            alt={imageAlt}
            width={1600}
            height={1600}
            sizes="(max-width: 900px) 100vw, 55vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}
