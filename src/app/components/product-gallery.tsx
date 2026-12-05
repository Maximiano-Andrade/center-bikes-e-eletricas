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
  const [selectedImage, setSelectedImage] = useState(
    variants[0]?.galleryImages?.[0] ?? variants[0]?.image ?? "",
  );

  if (!selectedVariant) {
    return null;
  }

  const galleryImages = selectedVariant.galleryImages ?? [selectedVariant.image];
  const selectedImageIndex = galleryImages.indexOf(selectedImage);
  const navigateImage = (direction: -1 | 1) => {
    const currentIndex = selectedImageIndex < 0 ? 0 : selectedImageIndex;
    const nextIndex =
      (currentIndex + direction + galleryImages.length) % galleryImages.length;
    setSelectedImage(galleryImages[nextIndex]);
  };

  return (
    <div className="product-gallery">
      <div
        className="product-detail-visual"
        style={{ backgroundColor: surface, position: "relative" }}
      >
        {badge && <span className="product-badge">{badge}</span>}
        <Image
          className="product-detail-photo active"
          src={selectedImage}
          alt={`${productName} na cor ${selectedVariant.name}`}
          fill
          sizes="(max-width: 760px) 100vw, 50vw"
          priority
        />
        {galleryImages.length > 1 && (
          <>
            <button
              className="product-gallery-arrow product-gallery-arrow-previous"
              type="button"
              aria-label="Imagem anterior"
              onClick={() => navigateImage(-1)}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              className="product-gallery-arrow product-gallery-arrow-next"
              type="button"
              aria-label="Próxima imagem"
              onClick={() => navigateImage(1)}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {galleryImages.length > 1 && (
        <div
          className="product-gallery-thumbnails"
          role="group"
          aria-label={`Outras imagens da scooter ${selectedVariant.name}`}
        >
          {galleryImages.map((image, index) => (
            <button
              className="product-gallery-thumbnail"
              type="button"
              key={image}
              aria-label={`Ver imagem ${index + 1} da scooter ${selectedVariant.name}`}
              aria-pressed={selectedImage === image}
              onClick={() => setSelectedImage(image)}
            >
              <span>
                <Image src={image} alt="" fill sizes="72px" />
              </span>
            </button>
          ))}
        </div>
      )}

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
              onClick={() => {
                setSelectedVariant(variant);
                setSelectedImage(variant.galleryImages?.[0] ?? variant.image);
              }}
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
