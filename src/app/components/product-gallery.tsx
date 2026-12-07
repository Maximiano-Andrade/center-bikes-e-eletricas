"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ProductColorVariant } from "../products";

type ProductGalleryProps = {
  badge?: string;
  productName: string;
  surface: string;
  variants: ProductColorVariant[];
};

/** Mídias de uma cor: o vídeo (se houver) vem primeiro, depois as fotos. */
function getVariantMedia(variant: ProductColorVariant) {
  const images = variant.galleryImages ?? [variant.image];
  return variant.video ? [variant.video.src, ...images] : images;
}

export default function ProductGallery({
  badge,
  productName,
  surface,
  variants,
}: ProductGalleryProps) {
  const [selectedVariant, setSelectedVariant] = useState(variants[0]);
  const [selectedMedia, setSelectedMedia] = useState(
    variants[0] ? getVariantMedia(variants[0])[0] : "",
  );
  const videoRef = useRef<HTMLVideoElement>(null);

  const isVideoSelected =
    !!selectedVariant?.video && selectedMedia === selectedVariant.video.src;

  // Com "reduzir movimento" ativado, o vídeo não começa sozinho.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [isVideoSelected, selectedMedia]);

  if (!selectedVariant) {
    return null;
  }

  const media = getVariantMedia(selectedVariant);
  const selectedIndex = media.indexOf(selectedMedia);
  const navigateMedia = (direction: -1 | 1) => {
    const currentIndex = selectedIndex < 0 ? 0 : selectedIndex;
    const nextIndex = (currentIndex + direction + media.length) % media.length;
    setSelectedMedia(media[nextIndex]);
  };

  return (
    <div className="product-gallery">
      <div
        className="product-detail-visual"
        style={{ backgroundColor: surface, position: "relative" }}
      >
        {badge && <span className="product-badge">{badge}</span>}
        {isVideoSelected && selectedVariant.video ? (
          <video
            ref={videoRef}
            key={selectedVariant.video.src}
            className="product-detail-video"
            src={selectedVariant.video.src}
            poster={selectedVariant.video.poster}
            aria-label={`Vídeo 360° da ${productName} na cor ${selectedVariant.name}`}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          <Image
            className="product-detail-photo active"
            src={selectedMedia}
            alt={`${productName} na cor ${selectedVariant.name}`}
            fill
            sizes="(max-width: 760px) 100vw, 50vw"
            priority
          />
        )}
        {media.length > 1 && (
          <>
            <button
              className="product-gallery-arrow product-gallery-arrow-previous"
              type="button"
              aria-label="Mídia anterior"
              onClick={() => navigateMedia(-1)}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              className="product-gallery-arrow product-gallery-arrow-next"
              type="button"
              aria-label="Próxima mídia"
              onClick={() => navigateMedia(1)}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {media.length > 1 && (
        <div
          className="product-gallery-thumbnails"
          role="group"
          aria-label={`Fotos e vídeo da scooter ${selectedVariant.name}`}
        >
          {media.map((item, index) => {
            const isVideo = item === selectedVariant.video?.src;
            return (
              <button
                className="product-gallery-thumbnail"
                type="button"
                key={item}
                aria-label={
                  isVideo
                    ? `Ver vídeo 360° da scooter ${selectedVariant.name}`
                    : `Ver imagem ${index + 1} da scooter ${selectedVariant.name}`
                }
                aria-pressed={selectedMedia === item}
                onClick={() => setSelectedMedia(item)}
              >
                <span>
                  <Image
                    src={
                      isVideo && selectedVariant.video
                        ? selectedVariant.video.poster
                        : item
                    }
                    alt=""
                    fill
                    sizes="72px"
                  />
                  {isVideo && (
                    <span className="product-gallery-video-badge">360°</span>
                  )}
                </span>
              </button>
            );
          })}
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
                setSelectedMedia(getVariantMedia(variant)[0]);
              }}
            >
              <span
                className="product-color-option-image"
                style={{ position: "relative" }}
              >
                <Image src={variant.image} alt="" fill sizes="72px" />
              </span>
              <span className="product-color-option-label">{variant.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
