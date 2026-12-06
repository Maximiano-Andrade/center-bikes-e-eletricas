import {
  CASH_DISCOUNT_PERCENT,
  INTEREST_FREE_INSTALLMENTS,
  MAX_INSTALLMENTS,
  getPaymentConditions,
} from "../payment";
import { CARD_BRANDS, CardBrandIcon, CashIcon, PixIcon } from "./payment-icons";

/** Formas de pagamento e valores, logo abaixo do preço na página do produto. */
export default function ProductPayment({ price }: { price: string }) {
  const conditions = getPaymentConditions(price);

  return (
    <section className="product-payment" aria-label="Formas de pagamento">
      <div className="product-payment-row">
        <div className="product-payment-icons" aria-hidden="true">
          <span className="product-payment-badge" title="Pix">
            <PixIcon />
          </span>
          <span className="product-payment-badge" title="Dinheiro">
            <CashIcon />
          </span>
        </div>
        <p>
          {conditions ? (
            <>
              <strong>{conditions.cashPrice}</strong> à vista
            </>
          ) : (
            <strong>À vista</strong>
          )}{" "}
          no Pix ou dinheiro
          <span className="product-payment-tag">
            {CASH_DISCOUNT_PERCENT}% de desconto
          </span>
        </p>
      </div>

      <div className="product-payment-row">
        <ul className="product-payment-icons" aria-label="Cartões aceitos">
          {CARD_BRANDS.map(({ name, icon }) => (
            <li key={name}>
              <CardBrandIcon name={name} icon={icon} width={38} />
            </li>
          ))}
        </ul>
        <p>
          {conditions ? (
            <>
              <strong>
                {INTEREST_FREE_INSTALLMENTS}x de {conditions.installmentValue}
              </strong>{" "}
              sem juros
            </>
          ) : (
            <>
              <strong>Até {INTEREST_FREE_INSTALLMENTS}x</strong> sem juros
            </>
          )}
          <span className="product-payment-detail">
            ou em até {MAX_INSTALLMENTS}x com juros do cartão
          </span>
        </p>
      </div>
    </section>
  );
}
