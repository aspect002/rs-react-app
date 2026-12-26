import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import productsData from '../data/products.json';
import type { CartItem, Product } from '../types/shop';

export interface ShopState {
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

export const useShopStore = create<ShopState>()(
  persist(
    (set) => ({
      products: productsData,
      cart: [],
      addToCart: (product) =>
        set((state) => {
          const exists = state.cart.some((item) => item.product.id === product.id);
          if (exists) {
            return {
              cart: state.cart.map((item) =>
                item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
              ),
            };
          }
          return { cart: [...state.cart, { product, quantity: 1 }] };
        }),
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.product.id !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { cart: state.cart.filter((item) => item.product.id !== productId) };
          }
          return {
            cart: state.cart.map((item) =>
              item.product.id === productId ? { ...item, quantity } : item,
            ),
          };
        }),
      clearCart: () => set({ cart: [] }),
    }),
    {
      name: 'mini-shop-cart',
      partialize: (state) => ({ cart: state.cart }),
    },
  ),
);
