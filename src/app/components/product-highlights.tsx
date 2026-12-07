import type { ReactNode } from "react";
import type { Product } from "../products";

type IconName =
  | "battery"
  | "battery-removable"
  | "shield"
  | "reverse"
  | "usb"
  | "nfc"
  | "panel"
  | "light"
  | "suspension"
  | "brake"
  | "plug"
  | "basket"
  | "key"
  | "stand";

type Highlight = { icon: IconName; title: string };

const MAX_HIGHLIGHTS = 8;
const MIN_HIGHLIGHTS = 3;

const iconPaths: Record<IconName, ReactNode> = {
  battery: (
    <>
      <rect x="3" y="7" width="16" height="11" rx="2" />
      <path d="M19 10.5h2v4h-2M9 5h4M11.5 9.5l-2 3.5h3l-2 3.5" />
    </>
  ),
  "battery-removable": (
    <>
      <rect x="4" y="5" width="10" height="15" rx="2" />
      <path d="M7.5 3h3M17 9.5h4m-2-2 2 2-2 2M17 15h4m-2-2 2 2-2 2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5 6v5.5c0 4.3 2.9 7.8 7 9.5 4.1-1.7 7-5.2 7-9.5V6l-7-3Z" />
      <path d="m8.8 12 2.2 2.2 4.4-4.6" />
    </>
  ),
  reverse: (
    <>
      <path d="M4 9h11a5 5 0 0 1 0 10H9" />
      <path d="m8 5-4 4 4 4" />
    </>
  ),
  usb: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M10.5 5.5h3M12.8 9.5l-2 3.5h2.6l-2 3.5" />
    </>
  ),
  nfc: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M8 10.2a2.5 2.5 0 0 1 0 3.6M11 8.6a5 5 0 0 1 0 6.8M14 7a7.4 7.4 0 0 1 0 10" />
    </>
  ),
  panel: (
    <>
      <path d="M3.5 16.5a8.5 8.5 0 1 1 17 0" />
      <path d="m12 16.5 4-5M6.5 16.5h1M16.5 16.5h1M12 8v1" />
    </>
  ),
  light: (
    <>
      <path d="M9 6.5a5.5 5.5 0 0 1 0 11V6.5Z" />
      <path d="M14 8h7M14 12h7M14 16h7" />
    </>
  ),
  suspension: (
    <>
      <path d="M12 2.5v3M12 18.5v3M8 5.5h8M8 18.5h8" />
      <path d="M8 5.5 16 8.5 8 11.5 16 14.5 8 17.5" />
    </>
  ),
  brake: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 3.5v3M20.5 12h-3M12 20.5v-3M3.5 12h3" />
    </>
  ),
  plug: (
    <>
      <path d="M9 3v4M15 3v4M6.5 7h11v3.5a5.5 5.5 0 0 1-11 0V7Z" />
      <path d="M12 16v2.5a2.5 2.5 0 0 0 2.5 2.5H16" />
    </>
  ),
  basket: (
    <>
      <path d="M3 9h18l-2 10.5H5L3 9Z" />
      <path d="M8 9l3-5M16 9l-3-5M9 13v3.5M12 13v3.5M15 13v3.5" />
    </>
  ),
  key: (
    <>
      <circle cx="7.5" cy="12" r="4" />
      <path d="M11.5 12H21M17.5 12v3M20.5 12v2.5" />
    </>
  ),
  stand: (
    <>
      <circle cx="9" cy="11" r="6" />
      <circle cx="9" cy="11" r="1.5" />
      <path d="m10.5 11 7 9M15.5 20h4M2.5 20h5" />
    </>
  ),
};

function HighlightIcon({ name }: { name: IconName }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

function isAvailable(value: string) {
  const normalized = value.trim().toLowerCase();
  return (
    normalized !== "" && normalized !== "não" && normalized !== "a consultar"
  );
}

function lowerFirst(text: string) {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

/**
 * Monta os destaques a partir da ficha técnica do produto,
 * para mostrar só recursos que o modelo realmente tem.
 */
export function getProductHighlights(product: Product): Highlight[] {
  const specs = new Map(
    (product.specifications ?? [])
      .filter(({ value }) => isAvailable(value))
      .map(({ label, value }) => [label.toLowerCase(), value]),
  );
  const get = (...labels: string[]) =>
    labels
      .map((label) => specs.get(label))
      .find((value) => value !== undefined);

  const highlights: Highlight[] = [];
  const add = (icon: IconName, title: string) =>
    highlights.push({ icon, title });

  const battery = get("bateria");
  if (battery?.toLowerCase().includes("lítio"))
    add("battery", "Bateria de lítio");
  if (battery?.toLowerCase().includes("removível")) {
    add("battery-removable", "Bateria removível");
  }

  if (get("alarme de fábrica")) add("shield", "Alarme de fábrica");
  else if (get("alarme antifurto")) add("shield", "Alarme antifurto");
  else if (get("sistema de alarme")) add("shield", "Sistema de alarme");

  if (get("sistema de ré", "marcha ré")) add("reverse", "Marcha ré");
  if (get("entrada usb")) add("usb", "Entrada USB para celular");

  const nfcCard = get("cartão nfc");
  const nfcBand = get("pulseira nfc");
  if (nfcCard && nfcBand) add("nfc", "Cartão e pulseira NFC");
  else if (nfcCard) add("nfc", "Cartão NFC");
  else if (nfcBand) add("nfc", "Pulseira NFC");

  const panel = get("painel");
  if (panel)
    add(
      "panel",
      `Painel ${panel.toLowerCase() === "led" ? "LED" : lowerFirst(panel)}`,
    );

  const headlight = get("farol");
  if (headlight) add("light", `Farol ${lowerFirst(headlight)}`);
  else if (get("iluminação")) add("light", `Iluminação ${get("iluminação")}`);

  const frontShock = get("amortecedor dianteiro");
  const rearShock = get("amortecedor traseiro");
  if (frontShock && rearShock)
    add("suspension", "Amortecedor dianteiro e traseiro");
  else if (frontShock) add("suspension", "Amortecedor dianteiro");
  else if (rearShock) add("suspension", "Amortecedor traseiro");

  const brakes = get("freios")?.toLowerCase();
  if (brakes?.includes("tambor")) add("brake", "Freios a tambor");
  else if (brakes?.includes("disco")) add("brake", "Freios a disco");

  if (get("carregador")?.toLowerCase().includes("bivolt")) {
    add("plug", "Carregador bivolt");
  }
  if (get("cesta dianteira")) add("basket", "Cesta dianteira");
  if (get("baú")) add("basket", "Baú");
  if (get("chave reserva")) add("key", "Chave reserva");
  else if (get("chaves")) add("key", `${get("chaves")} chaves`);

  const stand = get("descanso");
  if (stand) add("stand", `Descanso ${lowerFirst(stand)}`);

  return highlights.slice(0, MAX_HIGHLIGHTS);
}

export default function ProductHighlights({ product }: { product: Product }) {
  const highlights = getProductHighlights(product);

  if (highlights.length < MIN_HIGHLIGHTS) {
    return null;
  }

  return (
    <section
      className="product-highlights"
      aria-labelledby="product-highlights-title"
    >
      <div className="product-highlights-inner">
        <div className="product-highlights-heading">
          <p className="eyebrow">
            <span /> RECURSOS DO MODELO
          </p>
          <h2 id="product-highlights-title">
            Detalhes que <em>fazem diferença.</em>
          </h2>
          <p>O que vem com este modelo.</p>
        </div>
        <ul className="product-highlights-list">
          {highlights.map(({ icon, title }) => (
            <li key={title}>
              <span className="product-highlight-icon">
                <HighlightIcon name={icon} />
              </span>
              <span>{title}</span>
            </li>
          ))}
        </ul>
        <p className="product-highlights-note">
          Recursos conforme a ficha técnica deste modelo. Confira os detalhes
          com a equipe da loja.
        </p>
      </div>
    </section>
  );
}
