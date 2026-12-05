"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductColorVariant } from "../products";

type ProductGalleryProps = {
  badge?: string;
  productName: string;
  surface: string;
  variants: ProductColorVariant[];
};

export default function ProductGallery({
  badge,
  productName,
  surface,
  variants,
}: ProductGalleryProps) {
  const [selectedVariant, setSelectedVariant] = useState(variants[0]);

  if (!selectedVariant) {
    return null;
  }

  return (
    <div className="product-gallery">
      <div
        className="product-detail-visual"
        style={{ backgroundColor: surface, position: "relative" }}
      >
        {badge && <span className="product-badge">{badge}</span>}
        {variants.map((variant, index) => {
          const isSelected = selectedVariant.image === variant.image;
          return (
            <Image
              className={
                isSelected ? "product-detail-photo active" : "product-detail-photo"
              }
              src={variant.image}
              alt={isSelected ? `${productName} na cor ${variant.name}` : ""}
              aria-hidden={!isSelected}
              fill
              key={variant.image}
              sizes="(max-width: 760px) 100vw, 50vw"
              priority={index === 0}
            />
          );
        })}
      </div>

      <div className="product-color-picker">
        <p className="product-color-picker-heading" aria-live="polite">
          <span>Cor selecionada</span>
          <strong>{selectedVariant.name}</strong>
        </p>
        <div
          className="product-color-options"
          role="group"
          aria-label="Escolha a cor da scooter"
        >
          {variants.map((variant) => (
            <button
              className="product-color-option"
              type="button"
              key={variant.image}
              aria-label={`Selecionar cor ${variant.name}`}
              aria-pressed={selectedVariant.image === variant.image}
              onClick={() => setSelectedVariant(variant)}
            >
              <span
                className="product-color-option-image"
                style={{ position: "relative" }}
              >
                <Image
                  src={variant.image}
                  alt=""
                  fill
                  sizes="72px"
                />
              </span>
              <span className="product-color-option-label">{variant.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
