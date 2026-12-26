import { useState } from 'react';
import { useShopStore } from '../store/useShopStore';
import { CartItemRow } from './CartItemRow';

export const CartFlyout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const cart = useShopStore((state) => state.cart);
  const updateQuantity = useShopStore((state) => state.updateQuantity);
  const removeFromCart = useShopStore((state) => state.removeFromCart);
  const clearCart = useShopStore((state) => state.clearCart);

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="cart-wrapper">
      <button type="button" className="cart-toggle" onClick={() => setIsOpen((prev) => !prev)}>
        Cart ({totalCount}) — ${totalPrice}
      </button>
      {isOpen && (
        <aside className="cart-flyout" aria-label="Cart summary">
          {cart.length === 0 ? (
            <p>Cart is empty</p>
          ) : (
            <>
              <ul className="cart-list">
                {cart.map((item) => (
                  <CartItemRow
                    key={item.product.id}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                  />
                ))}
              </ul>
              <button type="button" onClick={clearCart}>
                Clear cart
              </button>
            </>
          )}
        </aside>
      )}
    </div>
  );
};
