import type { CartItem } from '../types/shop';

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export const CartItemRow = ({ item, onUpdateQuantity, onRemove }: CartItemRowProps) => {
  const { product, quantity } = item;

  return (
    <li className="cart-item">
      <span>
        {product.title} (${product.price})
      </span>
      <div className="cart-controls">
        <button type="button" onClick={() => onUpdateQuantity(product.id, quantity - 1)}>
          -
        </button>
        <span>{quantity}</span>
        <button type="button" onClick={() => onUpdateQuantity(product.id, quantity + 1)}>
          +
        </button>
        <button type="button" onClick={() => onRemove(product.id)}>
          Remove
        </button>
      </div>
    </li>
  );
};
