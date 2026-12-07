import {
  CASH_DISCOUNT_PERCENT,
  INTEREST_FREE_INSTALLMENTS,
  MAX_INSTALLMENTS,
} from "../payment";
import { CARD_BRANDS, CardBrandIcon, CashIcon, PixIcon } from "./payment-icons";

export default function PaymentOptions() {
  return (
    <section
      className="payment-options"
      aria-labelledby="payment-options-title"
    >
      <div className="payment-options-inner">
        <div className="payment-options-heading">
          <p className="eyebrow eyebrow-light">
            <span /> FORMAS DE PAGAMENTO
          </p>
          <h2 id="payment-options-title">
            Escolha
            <br />
            <em>como pagar.</em>
          </h2>
          <p>Condições para você dar o próximo passo.</p>
        </div>

        <div className="payment-card-offer">
          <p className="payment-kicker">EM ATÉ</p>
          <p className="payment-big-number">
            {MAX_INSTALLMENTS}
            <span>x</span>
          </p>
          <p className="payment-offer-title">no cartão</p>
          <p className="payment-offer-note">
            Até {INTEREST_FREE_INSTALLMENTS}x sem juros. Acima disso, com juros
            do cartão.
          </p>
          <ul className="payment-brands" aria-label="Bandeiras aceitas">
            {CARD_BRANDS.map(({ name, icon }) => (
              <li key={name}>
                <CardBrandIcon name={name} icon={icon} />
              </li>
            ))}
          </ul>
        </div>

        <div className="payment-pix-offer">
          <p className="payment-big-number">{CASH_DISCOUNT_PERCENT}%</p>
          <p className="payment-offer-title">de desconto à vista</p>
          <p className="payment-pix-label">
            <span className="payment-pix-icon">
              <PixIcon />
            </span>
            Pix
            <span className="payment-pix-icon payment-cash-icon">
              <CashIcon />
            </span>
            Dinheiro
          </p>
          <p className="payment-offer-note">Para pagamento à vista.</p>
        </div>
      </div>
      <p className="payment-options-footnote">
        Consulte as condições e as bandeiras disponíveis.
      </p>
    </section>
  );
}
