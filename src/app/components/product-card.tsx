"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product, ProductColorVariant } from "../products";
import ScooterArt from "./scooter-art";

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

/** Card de produto do catálogo (página inicial e recomendações). */
export default function ProductCard({ product }: { product: Product }) {
  const [selectedVariant, setSelectedVariant] = useState<
    ProductColorVariant | undefined
  >(product.colorVariants?.[0]);
  const image = selectedVariant?.image ?? product.image;
  const href = `/produtos/${product.slug}`;

  return (
    <article className="store-product-card">
      <div className="store-product-media">
        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}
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
