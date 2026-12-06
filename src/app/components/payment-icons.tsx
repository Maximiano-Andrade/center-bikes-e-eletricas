import Image, { type StaticImageData } from "next/image";
import eloIcon from "payment-icons/min/flat/elo.svg";
import mastercardIcon from "payment-icons/min/flat/mastercard.svg";
import visaIcon from "payment-icons/min/flat/visa.svg";
import { siPix } from "simple-icons";

// Ícones das bandeiras: biblioteca payment-icons (licença MPL-2.0).
export const CARD_BRANDS: { name: string; icon: StaticImageData }[] = [
  { name: "Visa", icon: visaIcon },
  { name: "Mastercard", icon: mastercardIcon },
  { name: "Elo", icon: eloIcon },
];

export function CardBrandIcon({
  name,
  icon,
  width = 54,
}: {
  name: string;
  icon: StaticImageData;
  width?: number;
}) {
  return (
    <Image
      src={icon}
      alt={name}
      title={name}
      width={width}
      height={Math.round((width * 471) / 750)}
    />
  );
}

// Símbolo do Pix: biblioteca simple-icons (licença CC0).
export function PixIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill={`#${siPix.hex}`}>
      <path d={siPix.path} />
    </svg>
  );
}

export function CashIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2.5" y="6" width="19" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M6 9.5v5M18 9.5v5" />
    </svg>
  );
}
