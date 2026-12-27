import { useShopStore } from '../store/useShopStore';
import type { Product } from '../types/shop';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const addToCart = useShopStore((state) => state.addToCart);

  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} />
      <span className="product-category">{product.category}</span>
      <h3>{product.title}</h3>
      <p>{product.description}</p>
      <div className="product-footer">
        <strong>${product.price}</strong>
        <button type="button" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
};
