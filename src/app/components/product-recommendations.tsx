import { parsePrice } from "../payment";
import { products, type Product } from "../products";
import ProductCard from "./product-card";

const MAX_RECOMMENDATIONS = 3;

/**
 * Modelos recomendados para quem está vendo `current`:
 * primeiro os da mesma categoria; se faltar (ou se ele for o único da
 * categoria), completa com os outros modelos de preço mais próximo.
 */
export function getRecommendations(current: Product) {
  const others = products.filter(
    (product) => product.showInCatalog && product.slug !== current.slug,
  );
  const currentPrice = parsePrice(current.price);
  const priceDistance = (product: Product) => {
    const price = parsePrice(product.price);
    if (currentPrice === null || price === null)
      return Number.POSITIVE_INFINITY;
    return Math.abs(price - currentPrice);
  };
  const byPrice = (a: Product, b: Product) =>
    priceDistance(a) - priceDistance(b);

  const sameCategory = others
    .filter((product) => product.category === current.category)
    .sort(byPrice);
  const otherCategories = others
    .filter((product) => product.category !== current.category)
    .sort(byPrice);

  return {
    hasSameCategory: sameCategory.length > 0,
    items: [...sameCategory, ...otherCategories].slice(0, MAX_RECOMMENDATIONS),
  };
}

export default function ProductRecommendations({
  product,
}: {
  product: Product;
}) {
  const { hasSameCategory, items } = getRecommendations(product);
  if (items.length === 0) return null;

  return (
    <section
      className="catalog product-recommendations"
      aria-labelledby="recommendations-title"
    >
      <div className="section-shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span /> Recomendados para você
            </p>
            <h2 id="recommendations-title">
              {hasSameCategory
                ? "Modelos parecidos"
                : "Você também pode gostar"}
            </h2>
          </div>
          <p className="section-intro">
            {hasSameCategory
              ? `Outras opções da categoria ${product.category} para comparar com a ${product.name}.`
              : "Outros modelos da loja para comparar antes de escolher."}
          </p>
        </div>

        <div className="product-grid">
          {items.map((item) => (
            <ProductCard product={item} key={item.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
