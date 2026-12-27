import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { useShopStore } from './store/useShopStore';

const renderApp = (route = '/') =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </MemoryRouter>,
  );

const BrokenThemeConsumer = () => {
  useTheme();
  return null;
};

describe('useShopStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useShopStore.setState({ cart: [] });
  });

  it('adds, updates, removes, and clears cart items', () => {
    const product = useShopStore.getState().products[0];
    useShopStore.getState().addToCart(product);
    useShopStore.getState().addToCart(product);
    expect(useShopStore.getState().cart).toEqual([{ product, quantity: 2 }]);

    useShopStore.getState().updateQuantity(product.id, 0);
    expect(useShopStore.getState().cart).toEqual([]);

    useShopStore.getState().addToCart(product);
    useShopStore.getState().removeFromCart(product.id);
    expect(useShopStore.getState().cart).toEqual([]);

    useShopStore.getState().addToCart(product);
    useShopStore.getState().clearCart();
    expect(useShopStore.getState().cart).toEqual([]);
  });
});

describe('App and ThemeContext', () => {
  beforeEach(() => {
    localStorage.clear();
    useShopStore.setState({ cart: [] });
  });

  it('updates cart flyout, persists across navigation, and toggles theme', () => {
    localStorage.setItem('mini-shop-theme', 'dark');
    renderApp('/');
    expect(document.documentElement.dataset.theme).toBe('dark');

    fireEvent.click(screen.getByRole('button', { name: /theme: light/iu }));
    expect(document.documentElement.dataset.theme).toBe('light');

    fireEvent.click(screen.getAllByRole('button', { name: /add to cart/iu })[0]);
    fireEvent.click(screen.getByRole('button', { name: /cart \(1\)/iu }));
    fireEvent.click(screen.getByRole('button', { name: '+' }));
    fireEvent.click(screen.getByRole('button', { name: '-' }));
    expect(screen.getByRole('button', { name: /cart \(1\) — \$120/iu })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: /about/iu }));
    expect(screen.getByRole('button', { name: /cart \(1\) — \$120/iu })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /remove/iu }));
    expect(screen.getByText(/cart is empty/iu)).toBeInTheDocument();
  });

  it('throws if useTheme is called outside ThemeProvider', () => {
    expect(() => render(<BrokenThemeConsumer />)).toThrow(
      'useTheme must be used within a ThemeProvider',
    );
  });
});
